"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { readSpoken } from "@/lib/spoken";
import { LiveBars, MicOrb } from "./AppGraphics";
import { Microphone, Stop, Spinner, Warning } from "@phosphor-icons/react";

/**
 * The mic.
 *
 * Deliberately one button. A person who has just lost money does not want a
 * language picker, a settings panel or a choice about codecs. They want to say
 * what happened. The model works out which language that was.
 */

export interface Heard {
  transcript: string;
  language: string;
  amount: number | null;
  route: "upi" | "card" | "netbanking" | "wallet" | "cash" | null;
  minutesAgo: number | null;
  consent: "unauthorised" | "deceived" | "unsure" | null;
  frozenAccount: boolean;
}

export function VoiceIntake({
  onHeard,
  prompt = "Tell me what happened, in your own words",
  hint = "Speak in any Indian language. Hindi, Kannada, Tamil, Bangla, Marathi, or English.",
  big = false,
  label = "Speak instead of typing",
}: {
  onHeard: (h: Heard) => void;
  prompt?: string;
  hint?: string;
  big?: boolean;
  label?: string;
}) {
  const [state, setState] = useState<"idle" | "recording" | "working" | "error">("idle");
  const [message, setMessage] = useState<string | null>(null);
  const [seconds, setSeconds] = useState(0);

  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<BlobPart[]>([]);
  const tickRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // "model" = server has an OpenAI key (any Indian language, gpt-4o-transcribe).
  // "browser" = no key: the browser's own speech recognition plus a rules reader.
  const [engine, setEngine] = useState<"model" | "browser" | null>(null);
  const [lang, setLang] = useState<"en-IN" | "hi-IN">("en-IN");
  const [live, setLive] = useState("");
  const speechRef = useRef<{ stop: () => void } | null>(null);
  const finalRef = useRef("");

  useEffect(() => {
    fetch("/api/listen")
      .then((r) => r.json())
      .then((d) => setEngine(d.model ? "model" : "browser"))
      .catch(() => setEngine("browser"));
  }, []);

  const stopTicking = () => {
    if (tickRef.current) clearInterval(tickRef.current);
    tickRef.current = null;
  };

  const send = useCallback(
    async (blob: Blob) => {
      setState("working");
      const form = new FormData();
      // The extension has to match the container or the API rejects it.
      const ext = blob.type.includes("mp4") ? "mp4" : blob.type.includes("ogg") ? "ogg" : "webm";
      form.append("audio", new File([blob], `speech.${ext}`, { type: blob.type }));
      try {
        const res = await fetch("/api/listen", { method: "POST", body: form });
        const data = await res.json();
        if (!res.ok) {
          setMessage(data.error ?? "That did not work. Type it instead.");
          setState("error");
          return;
        }
        setState("idle");
        setMessage(null);
        onHeard(data as Heard);
      } catch {
        setMessage("Could not reach the server. Type it instead.");
        setState("error");
      }
    },
    [onHeard],
  );

  const startBrowser = useCallback(() => {
    type Rec = {
      lang: string; continuous: boolean; interimResults: boolean;
      onresult: (e: { resultIndex: number; results: ArrayLike<{ isFinal: boolean; 0: { transcript: string } }> }) => void;
      onerror: (e: { error: string }) => void; onend: () => void; start: () => void; stop: () => void;
    };
    const w = window as unknown as { SpeechRecognition?: new () => Rec; webkitSpeechRecognition?: new () => Rec };
    const Ctor = w.SpeechRecognition ?? w.webkitSpeechRecognition;
    if (!Ctor) {
      setMessage("This browser has no built-in speech recognition. Use Chrome or Edge, or set OPENAI_API_KEY on the server.");
      setState("error");
      return;
    }
    const rec = new Ctor();
    rec.lang = lang;
    rec.continuous = true;
    rec.interimResults = true;
    finalRef.current = "";
    setLive("");
    rec.onresult = (e) => {
      let interim = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const r = e.results[i];
        if (r.isFinal) finalRef.current += r[0].transcript + " ";
        else interim += r[0].transcript;
      }
      setLive((finalRef.current + interim).trim());
    };
    rec.onerror = (e) => {
      if (e.error === "not-allowed") setMessage("Microphone permission was refused. Type it instead.");
      else if (e.error !== "no-speech" && e.error !== "aborted") setMessage(`Speech recognition stopped (${e.error}).`);
    };
    rec.onend = () => {
      stopTicking();
      const text = finalRef.current.trim() || "";
      if (!text) {
        setState((s) => (s === "recording" ? "idle" : s));
        return;
      }
      setState("idle");
      onHeard(readSpoken(text, lang === "hi-IN" ? "hindi" : "english"));
    };
    rec.start();
    speechRef.current = rec;
    setSeconds(0);
    setState("recording");
    tickRef.current = setInterval(() => {
      setSeconds((s) => {
        if (s >= 59) {
          speechRef.current?.stop();
          stopTicking();
        }
        return s + 1;
      });
    }, 1000);
  }, [lang, onHeard]);

  const start = useCallback(async () => {
    setMessage(null);
    if (engine === "browser") {
      startBrowser();
      return;
    }
    if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
      setMessage("This browser will not give us the microphone. Type it instead.");
      setState("error");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const rec = new MediaRecorder(stream);
      chunksRef.current = [];
      rec.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      rec.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(chunksRef.current, { type: rec.mimeType || "audio/webm" });
        if (blob.size > 0) void send(blob);
        else {
          setMessage("Nothing was recorded.");
          setState("error");
        }
      };
      rec.start();
      recorderRef.current = rec;
      setSeconds(0);
      setState("recording");
      tickRef.current = setInterval(() => {
        setSeconds((s) => {
          // Hard stop at 60s. Past that it is a monologue, not a report.
          if (s >= 59) {
            recorderRef.current?.stop();
            stopTicking();
          }
          return s + 1;
        });
      }, 1000);
    } catch {
      setMessage("Microphone permission was refused. Type it instead.");
      setState("error");
    }
  }, [send, engine, startBrowser]);

  const stop = useCallback(() => {
    stopTicking();
    if (speechRef.current) {
      speechRef.current.stop();
      speechRef.current = null;
      return;
    }
    recorderRef.current?.stop();
  }, []);

  return (
    <div className={big ? "voice-intake voice-intake-hero" : "voice-intake"}>
      <p className="text-[14.5px] font-medium leading-snug">{prompt}</p>
      <p className="mt-1 text-[12.5px] leading-5" style={{ color: "var(--ink-3)" }}>
        {hint}
      </p>

      {big && (
        <button
          type="button"
          onClick={state === "recording" ? stop : start}
          disabled={state === "working"}
          className="mic-orb-btn mt-5"
          aria-label={state === "recording" ? "Stop recording" : label}
        >
          <MicOrb live={state === "recording"} />
          <LiveBars live={state === "recording"} />
        </button>
      )}

      <div className="mt-3 flex flex-wrap items-center gap-3">
        {state === "recording" ? (
          <button type="button" onClick={stop} className="btn btn-emergency px-4 py-2.5 text-sm">
            <Stop size={16} weight="fill" />
            Stop ({60 - seconds}s)
          </button>
        ) : (
          <button
            type="button"
            onClick={start}
            disabled={state === "working"}
            className={big ? "btn btn-primary px-6 py-4 text-base" : "btn btn-primary px-4 py-2.5 text-sm"}
          >
            {state === "working" ? (
              <>
                <Spinner size={16} className="animate-spin" />
                Listening to it
              </>
            ) : (
              <>
                <Microphone size={big ? 20 : 16} weight="fill" />
                {label}
              </>
            )}
          </button>
        )}

        {state === "recording" && (
          <span className="flex items-center gap-2 text-[13px]" style={{ color: "var(--crit)" }}>
            <span className="voice-dot" aria-hidden />
            Recording
          </span>
        )}
      </div>

      {engine === "browser" && state !== "recording" && (
        <div className="mt-3 flex items-center gap-2 text-[12.5px]" role="group" aria-label="Language you will speak">
          <span style={{ color: "var(--ink-3)" }}>I will speak in</span>
          {(["en-IN", "hi-IN"] as const).map((l) => (
            <button
              key={l}
              type="button"
              aria-pressed={lang === l}
              onClick={() => setLang(l)}
              className="btn !rounded-full px-3 py-1 text-[12.5px]"
              style={{
                background: lang === l ? "var(--accent-soft)" : "var(--surface-2)",
                border: `1px solid ${lang === l ? "var(--accent)" : "var(--line-strong)"}`,
                color: "var(--ink)",
              }}
            >
              {l === "en-IN" ? "English / Hinglish" : "हिंदी"}
            </button>
          ))}
        </div>
      )}

      {live && (
        <p className="mt-3 rounded-xl border p-3 text-[14px] leading-6" style={{ borderColor: "var(--line)", background: "var(--surface-2)" }} aria-live="polite">
          &ldquo;{live}&rdquo;
        </p>
      )}

      {message && (
        <p
          className="mt-2.5 flex items-start gap-1.5 text-[13px] leading-5"
          style={{ color: "var(--warn)" }}
          role="status"
        >
          <Warning size={14} className="mt-0.5 shrink-0" weight="fill" />
          {message}
        </p>
      )}

      <p className="mt-2.5 text-[11.5px] leading-5" style={{ color: "var(--ink-4)" }}>
        {engine === "browser"
          ? "Speech is recognised by your browser. No OpenAI key is set on this server, so a built-in rules reader picks out the amount, route, time and consent."
          : "The recording goes to an OpenAI model to be turned into text, and is not stored. Advice comes back in English or Hindi, which are the versions a person has checked."}
      </p>
    </div>
  );
}
