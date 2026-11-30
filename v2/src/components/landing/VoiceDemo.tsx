"use client";

import { useEffect, useState } from "react";

/**
 * A looping, illustrative replay of the real voice flow: the sentence is "spoken",
 * then the four fields light up one by one as the rules reader would fill them.
 */
const SAMPLES = [
  {
    lang: "Hinglish",
    text: "Bees minute pehle mere account se pachaas hazaar UPI se gaye. Bank wala bankar call aaya, maine OTP bata diya.",
    fields: ["₹50,000", "UPI", "20 min ago", "Deceived"],
  },
  {
    lang: "हिंदी",
    text: "अभी अभी मेरे खाते से पच्चीस हज़ार रुपये कार्ड से कट गए, मैंने कुछ नहीं किया।",
    fields: ["₹25,000", "Card", "Just now", "Unauthorised"],
  },
  {
    lang: "English",
    text: "Two hours ago two lakh went by net banking. I didn't share anything, it just vanished.",
    fields: ["₹2,00,000", "Net banking", "2 hours ago", "Unauthorised"],
  },
];
const LABELS = ["Amount", "Route", "When", "Consent"];

export function VoiceDemo() {
  const [i, setI] = useState(0);
  const [chars, setChars] = useState(0);
  const [lit, setLit] = useState(0);
  const sample = SAMPLES[i];

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const len = sample.text.length;
    if (reduce) {
      timers.push(setTimeout(() => { setChars(len); setLit(4); }, 0));
      return () => timers.forEach(clearTimeout);
    }
    let c = 0;
    let l = 0;
    const lightUp = () => {
      l += 1;
      setLit(l);
      if (l < 4) timers.push(setTimeout(lightUp, 420));
      else timers.push(setTimeout(() => setI((n) => (n + 1) % SAMPLES.length), 2600));
    };
    const type = () => {
      c = Math.min(c + 2, len);
      setChars(c);
      if (c < len) timers.push(setTimeout(type, 38));
      else timers.push(setTimeout(lightUp, 420));
    };
    timers.push(setTimeout(() => { setChars(0); setLit(0); type(); }, 300));
    return () => timers.forEach(clearTimeout);
  }, [i, sample.text.length]);

  const speaking = chars < sample.text.length;

  return (
    <div className="voice-demo" aria-label="Illustration of voice triage">
      <div className="flex items-center justify-between gap-3">
        <span className="flex items-center gap-2 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-[#efad48]">
          <span className={`vd-dot ${speaking ? "is-live" : ""}`} />
          {speaking ? "Listening" : "Heard"} · {sample.lang}
        </span>
        <span className="num text-[0.66rem] text-[#8f8b84]">no form · one breath</span>
      </div>

      <div className="vd-wave" aria-hidden="true">
        {Array.from({ length: 36 }).map((_, k) => (
          <span key={k} className={speaking ? "is-live" : ""} style={{ animationDelay: `${(k * 73) % 900}ms`, height: `${18 + ((k * 37) % 62)}%` }} />
        ))}
      </div>

      <p className="vd-text" lang={sample.lang === "हिंदी" ? "hi" : "en"}>
        &ldquo;{sample.text.slice(0, chars)}<span className={speaking ? "vd-caret" : "hidden"} />{speaking ? "" : "”"}
      </p>

      <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {LABELS.map((label, k) => (
          <div key={label} className={`vd-field ${lit > k ? "is-lit" : ""}`}>
            <span className="block text-[0.6rem] font-bold uppercase tracking-[0.14em] text-[#8f8b84]">{label}</span>
            <span className="mt-1 block text-[0.92rem] font-semibold text-[#f5f0e6]">{lit > k ? sample.fields[k] : "…"}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
