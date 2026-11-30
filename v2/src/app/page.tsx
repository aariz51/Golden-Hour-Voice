import Link from "next/link";
import {
  ArrowRight,
  Bank,
  CheckCircle,
  ClockCountdown,
  FileText,
  Fingerprint,
  LockKey,
  Microphone,
  PhoneCall,
  Scales,
  ShieldCheck,
  Snowflake,
  SpeakerHigh,
  Waveform,
} from "@phosphor-icons/react/dist/ssr";
import { SiteHeader } from "@/components/SiteHeader";
import { Reveal } from "@/components/landing/Reveal";
import { VoiceDemo } from "@/components/landing/VoiceDemo";
import { DecayChart, HeroClock, MoneyTrail } from "@/components/landing/Graphics";

function SectionHead({ n, eyebrow, title, body, dark = false }: { n: string; eyebrow: string; title: React.ReactNode; body?: React.ReactNode; dark?: boolean }) {
  return (
    <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-7">
        <p className={`flex items-center gap-3 ${dark ? "text-[0.68rem] font-bold uppercase tracking-[0.18em] text-[#e9a23b]" : "eyebrow"}`}>
          <span className="num opacity-70">{n}</span>
          <span className={`h-px w-8 ${dark ? "bg-[#e9a23b]/50" : "bg-[var(--accent)]/40"}`} />
          {eyebrow}
        </p>
        <h2 className="display mt-4 text-[2.4rem] leading-[1] sm:text-[3.3rem]">{title}</h2>
      </div>
      {body && <p className={`max-w-[34rem] text-[0.98rem] leading-7 lg:col-span-5 ${dark ? "text-[#b9b6af]" : "text-[var(--ink-2)]"}`}>{body}</p>}
    </Reveal>
  );
}

export default function Home() {
  return (
    <div className="public-grain min-h-screen overflow-x-clip">
      <SiteHeader />
      <main>
        {/* 01 · HERO: what it is, who it is for, why now */}
        <section className="relative mx-auto grid max-w-7xl gap-12 px-4 pb-16 pt-12 sm:px-6 sm:pt-16 lg:grid-cols-12 lg:items-center lg:gap-10 lg:pb-24">
          <div className="lg:col-span-6">
            <p className="eyebrow flex items-center gap-2"><span className="live-dot" />Voice-first · बोलकर रिपोर्ट करें</p>
            <h1 className="display hero-title mt-5 text-[3.1rem] leading-[0.95] sm:text-[4.4rem] lg:text-[5rem]">
              Lost money to fraud? <em className="text-[var(--accent)]">Just say</em> what happened.
            </h1>
            <p className="mt-6 max-w-[36rem] text-[1.05rem] leading-8 text-[var(--ink-2)] sm:text-[1.15rem]">
              Golden Hour is a voice-first action room for cyber-fraud victims in India. Speak once in Hindi,
              English or Hinglish, and it builds your case, starts a live recovery clock and tells you the
              one call that saves the most money in the next ten minutes.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/action-room/intake" className="btn btn-primary cta-pulse px-6 py-4 text-[0.95rem]">
                <Microphone size={18} weight="fill" />Speak what happened
              </Link>
              <a href="tel:1930" className="btn btn-emergency px-5 py-4 text-[0.95rem]"><PhoneCall size={17} weight="fill" />Call 1930 now</a>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-[0.72rem] font-semibold text-[var(--ink-3)]">
              <span className="flex items-center gap-1.5"><Waveform size={14} />SPEAK, DON&rsquo;T TYPE</span>
              <span className="flex items-center gap-1.5"><LockKey size={14} />NO SIGN-UP</span>
              <span className="flex items-center gap-1.5"><Fingerprint size={14} />CASE STAYS ON YOUR PHONE</span>
            </div>
          </div>

          <div className="relative lg:col-span-6">
            <div className="hero-stage">
              <HeroClock />
              <ol className="hero-feed" aria-label="What happens after you speak">
                {[
                  ["00:00", "You speak", "“50 hazaar UPI se gaye…”"],
                  ["00:04", "Case built", "₹50,000 · UPI · 20 min ago"],
                  ["00:05", "Clock started", "59% still freezable"],
                  ["00:06", "First action", "Call 1930 · script in हिंदी"],
                ].map(([t, a, b], i) => (
                  <li key={a} style={{ animationDelay: `${0.5 + i * 0.55}s` }}>
                    <span className="num text-[0.62rem] text-[#8f8b84]">{t}</span>
                    <span className="block text-[0.8rem] font-semibold text-[#f5f0e6]">{a}</span>
                    <span className="block text-[0.72rem] text-[#aaa79f]">{b}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* 02 · PROBLEM: the clock nobody shows you */}
        <section className="border-y border-[var(--line)] bg-[color-mix(in_srgb,var(--surface-2)_70%,transparent)] py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <SectionHead
              n="02"
              eyebrow="Why minutes matter"
              title={<>The money is freezable for about <em className="text-[var(--accent)]">an hour.</em> Then it is gone.</>}
              body="Stolen money is moved through mule accounts within minutes. The faster a freeze request lands, the more of it can be held. Nobody tells a victim this while it still matters. They get a long typed form instead."
            />
            <div className="mt-12 grid gap-6 lg:grid-cols-12">
              <Reveal className="public-card p-5 sm:p-7 lg:col-span-8"><DecayChart /><p className="mt-3 text-[0.72rem] text-[var(--ink-4)]">Hollow dots are published anchors; bands are published ranges; the line between them is our interpolation. Sources on <Link href="/methodology" className="underline">/methodology</Link>.</p></Reveal>
              <div className="grid gap-4 lg:col-span-4">
                {[
                  ["~23 lakh", "cyber-fraud complaints on NCRP in 2026, up from 4.52 lakh in 2021."],
                  ["86%", "of ₹52,969 crore reported (Apr 2021–Nov 2025) was not stopped. Only ₹7,647 crore was."],
                  ["1930", "is the helpline that triggers a freeze. Most victims learn it exists too late."],
                ].map(([big, body], i) => (
                  <Reveal key={big} delay={i * 90} className="public-card p-5">
                    <p className="display stat-num text-[2.4rem] leading-none text-[var(--accent)]">{big}</p>
                    <p className="mt-2 text-[0.86rem] leading-6 text-[var(--ink-2)]">{body}</p>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 03 · SOLUTION: voice */}
        <section className="bg-[#101416] py-20 text-[#f5f0e6] sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <SectionHead
              dark
              n="03"
              eyebrow="The fix: speak, don’t type"
              title={<>One breath replaces <em className="text-[#e9a23b]">the whole form.</em></>}
              body="Someone who has just lost money is shaking, on a phone, often not comfortable typing English. So the front door is a microphone. Say it the way you would say it to family, and the four facts that change the advice are pulled out for you."
            />
            <div className="mt-12 grid gap-6 lg:grid-cols-12 lg:items-stretch">
              <Reveal className="lg:col-span-7"><VoiceDemo /></Reveal>
              <div className="grid gap-3 lg:col-span-5">
                {[
                  [Microphone, "Tap once and talk", "Hindi, English or Hinglish in any modern browser, with no key. Any Indian language when a speech model is connected."],
                  [CheckCircle, "See what was heard", "Amount, route, time and consent are filled from your voice and shown back with the transcript, so you can correct anything."],
                  [SpeakerHigh, "Missing something? It asks aloud", "If you forgot when it happened, the app says the question out loud, in your language, one at a time."],
                ].map(([Icon, t, b], i) => { const I = Icon as typeof Microphone; return (
                  <Reveal key={t as string} delay={i * 110} className="dark-card flex gap-4 p-5">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#e9a23b]/12 text-[#e9a23b]"><I size={20} weight="duotone" /></span>
                    <span><span className="block text-[0.95rem] font-semibold">{t as string}</span><span className="mt-1 block text-[0.84rem] leading-6 text-[#aaa79f]">{b as string}</span></span>
                  </Reveal>
                ); })}
              </div>
            </div>
          </div>
        </section>

        {/* 04 · HOW: the money trail makes speed concrete */}
        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24">
          <SectionHead
            n="04"
            eyebrow="See the money move"
            title={<>Layer one is the only layer <em className="text-[var(--accent)]">worth chasing.</em></>}
            body="Banks hold mule-account lists for the first hop, so money still sitting there can usually be frozen. Every minute it fans further out, to cash, crypto and merchants. The action room shows you where yours probably is right now."
          />
          <Reveal className="public-card mt-12 p-4 sm:p-8"><MoneyTrail /></Reveal>
        </section>

        {/* 05 · PRODUCT: the action room */}
        <section className="border-y border-[var(--line)] bg-[color-mix(in_srgb,var(--surface-2)_70%,transparent)] py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <SectionHead
              n="05"
              eyebrow="Then, the action room"
              title={<>Every next step, <em className="text-[var(--accent)]">ranked by money saved.</em></>}
              body="What you said becomes a working case. Each job gets its own page, and the first thing on screen is always the action that recovers the most."
            />
            <Reveal className="room-preview mt-12">
              <div className="grid gap-px overflow-hidden rounded-[1.4rem] bg-[#262c2e] lg:grid-cols-3">
                <div className="bg-[#111617] p-6">
                  <p className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-[#8f8b84]">Recovery clock · demo case</p>
                  <p className="display mt-3 text-[3.6rem] leading-none text-[#efad48]">59%</p>
                  <p className="mt-1 text-[0.8rem] text-[#aaa79f]">still freezable · falling 1.5 pts / 10 min</p>
                  <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-[#262c2e]"><div className="room-bar h-full rounded-full bg-[#e9a23b]" /></div>
                </div>
                <div className="bg-[#111617] p-6">
                  <p className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-[#8f8b84]">Do this first</p>
                  <ol className="mt-3 space-y-2.5 text-[0.86rem]">
                    {["Call 1930 — freeze request", "Tell your bank in writing", "Save screenshots & SMS", "File on cybercrime.gov.in"].map((a, i) => (
                      <li key={a} className="flex items-center gap-3"><span className={`num grid h-6 w-6 shrink-0 place-items-center rounded-full text-[0.68rem] ${i === 0 ? "bg-[#e9a23b] text-[#111416]" : "border border-[#3a4245] text-[#aaa79f]"}`}>{i + 1}</span><span className={i === 0 ? "font-semibold text-[#f5f0e6]" : "text-[#b9b6af]"}>{a}</span></li>
                    ))}
                  </ol>
                </div>
                <div className="bg-[#111617] p-6">
                  <p className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-[#8f8b84]">Also in your room</p>
                  <ul className="mt-3 grid grid-cols-2 gap-2 text-[0.78rem] text-[#d6d2cd]">
                    {[[PhoneCall, "Call script"], [ClockCountdown, "Money trail"], [FileText, "Complaint draft"], [ShieldCheck, "Evidence locker"], [Bank, "Bank tracker"], [Scales, "Legal position"]].map(([Icon, l]) => { const I = Icon as typeof PhoneCall; return (
                      <li key={l as string} className="flex items-center gap-2 rounded-lg border border-[#262c2e] px-2.5 py-2"><I size={14} color="#e9a23b" />{l as string}</li>
                    ); })}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 06 · THE FORK */}
        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24">
          <SectionHead n="06" eyebrow="The question nobody asks" title={<>Did you approve the payment?</>} body="It sounds like a detail. It decides which law protects you. Your voice answer sorts it automatically." />
          <div className="relative mt-12 grid gap-5 md:grid-cols-2">
            <span className="fork-or" aria-hidden="true">or</span>
            <Reveal className="public-card p-6 sm:p-8">
              <p className="eyebrow">“It moved without me doing anything”</p>
              <h3 className="display mt-3 text-[1.9rem] leading-tight">Unauthorised</h3>
              <p className="mt-3 text-[0.92rem] leading-7 text-[var(--ink-2)]">RBI circular RBI/2017-18/15 gives <strong className="text-[var(--ink)]">zero liability</strong> if you tell your bank within 3 working days, and the bank must re-credit within 10. The clock on that is visible in your room.</p>
            </Reveal>
            <Reveal delay={120} className="public-card p-6 sm:p-8">
              <p className="eyebrow" style={{ color: "var(--crit)" }}>“I sent it, because I was misled”</p>
              <h3 className="display mt-3 text-[1.9rem] leading-tight">Deceived</h3>
              <p className="mt-3 text-[0.92rem] leading-7 text-[var(--ink-2)]">That circular does not cover you, and banks routinely refuse these claims. <strong className="text-[var(--ink)]">Speed is the only lever</strong>, so the freeze request leads everything.</p>
            </Reveal>
          </div>
        </section>

        {/* 07 · SECOND VICTIM */}
        <section className="frozen-band py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <SectionHead
              n="07"
              eyebrow="The victim nobody builds for"
              title={<>₹175 disputed. <em className="text-[var(--accent)]">₹18.6 lakh frozen.</em></>}
              body="Shopkeepers and freelancers who accept UPI from strangers can receive one tainted payment and wake up to their whole balance locked. No portal has a door for them. Golden Hour does."
            />
            <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                [Snowflake, "Account frozen", "Tell us the disputed amount, the state and who froze it."],
                [Scales, "Legality test", "BNSS 106 & 107, and where Madras, Bombay, Delhi and Karnataka High Courts disagree."],
                [FileText, "Letter + RTI", "A bank letter asking to release the undisputed balance, and an RTI draft."],
                [CheckCircle, "Track it", "Statutory deadlines and what each portal status actually means."],
              ].map(([Icon, t, b], i) => { const I = Icon as typeof Snowflake; return (
                <Reveal key={t as string} delay={i * 90} className="public-card step-card p-5">
                  <span className="num text-[0.66rem] text-[var(--ink-4)]">0{i + 1}</span>
                  <I size={24} weight="duotone" color="var(--accent)" className="mt-3" />
                  <h3 className="mt-3 text-[0.98rem] font-semibold">{t as string}</h3>
                  <p className="mt-1.5 text-[0.84rem] leading-6 text-[var(--ink-2)]">{b as string}</p>
                </Reveal>
              ); })}
            </div>
            <Reveal className="mt-8"><Link href="/action-room/frozen" className="btn btn-secondary px-5 py-3.5 text-sm">Check my frozen account <ArrowRight size={16} weight="bold" /></Link></Reveal>
          </div>
        </section>

        {/* 08 · TRUST */}
        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24">
          <SectionHead n="08" eyebrow="Why you can trust the answer" title={<>The model listens. <em className="text-[var(--accent)]">Rules decide.</em></>} body="Someone deciding what to do in the next ten minutes deserves the same answer every time they ask." />
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {[
              [Scales, "Evidence-led", "Every figure carries a source. Every legal position cites the circular, section or judgment it rests on. Interpolation is drawn differently from data."],
              [LockKey, "Private by design", "No account, no database. Your case lives in your browser. We never ask for Aadhaar, PAN, card numbers or OTPs."],
              [ShieldCheck, "Honest about limits", "An independent prototype with synthetic data. It does not connect to NCRP, CFCFRMS or any bank, and every simulated step says so."],
            ].map(([Icon, t, b], i) => { const I = Icon as typeof Scales; return (
              <Reveal key={t as string} delay={i * 100} className="public-card p-6">
                <I size={26} weight="duotone" color="var(--accent)" />
                <h3 className="mt-5 text-[1.05rem] font-semibold">{t as string}</h3>
                <p className="mt-2 text-[0.88rem] leading-7 text-[var(--ink-2)]">{b as string}</p>
              </Reveal>
            ); })}
          </div>
          <Reveal className="mt-6 flex flex-wrap gap-3 text-sm">
            <Link href="/how-it-works" className="btn btn-ghost px-4 py-2.5">What is real and what is mocked <ArrowRight size={14} /></Link>
            <Link href="/methodology" className="btn btn-ghost px-4 py-2.5">Sources & methodology <ArrowRight size={14} /></Link>
            <Link href="/proposal" className="btn btn-ghost px-4 py-2.5">The four-field fix for banks <ArrowRight size={14} /></Link>
          </Reveal>
        </section>

        {/* 09 · FINAL CTA */}
        <section className="final-cta relative overflow-hidden bg-[#101416] px-4 py-20 text-center text-[#f5f0e6] sm:px-6 sm:py-28">
          <div className="final-rings" aria-hidden="true"><span /><span /><span /></div>
          <Reveal className="relative mx-auto max-w-3xl">
            <p className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-[#e9a23b]">If it just happened</p>
            <h2 className="display mt-4 text-[2.8rem] leading-[0.98] sm:text-[4.2rem]">The clock is already running. <em className="text-[#e9a23b]">Say what happened.</em></h2>
            <p className="mx-auto mt-5 max-w-xl text-[0.98rem] leading-7 text-[#b9b6af]">Thirty seconds of talking. No account, no form. Then the one call that matters most.</p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/action-room/intake" className="btn bg-[#e9a23b] px-6 py-4 text-[0.95rem] text-[#111416] hover:bg-[#f0b04c]"><Microphone size={18} weight="fill" />Speak what happened</Link>
              <a href="tel:1930" className="btn border border-[#424a4d] bg-[#171c1e] px-6 py-4 text-[0.95rem] text-[#f5f0e6]"><PhoneCall size={17} weight="fill" />Call 1930</a>
            </div>
          </Reveal>
        </section>
      </main>
      <footer className="border-t border-[#22282a] bg-[#0c0f10] px-4 py-8 text-[0.74rem] text-[#8f8b84] sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 sm:flex-row">
          <span>Golden Hour · पहला घंटा — independent prototype. Not affiliated with I4C, MHA, NCRP or any bank. All case data is synthetic.</span>
          <span>Official reporting: <a className="underline" href="https://cybercrime.gov.in" target="_blank" rel="noreferrer">cybercrime.gov.in</a> · 1930</span>
        </div>
      </footer>
    </div>
  );
}
