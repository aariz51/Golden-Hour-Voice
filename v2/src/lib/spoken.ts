/**
 * Keyless fallback for voice intake.
 *
 * When no OpenAI key is configured, the browser's own speech recognition turns
 * speech into text and this rules-based reader pulls out the same four fields
 * the model would: amount, route, how long ago, and whether the victim approved
 * the payment. It understands English, Hinglish and Devanagari Hindi for the
 * phrases people actually use. Anything it does not hear stays null, and the
 * triage screen asks for it.
 */

import type { Heard } from "@/components/VoiceIntake";

const DEVANAGARI_DIGITS = "०१२३४५६७८९";

const WORD_NUM: Record<string, number> = {
  one: 1, ek: 1, एक: 1,
  two: 2, do: 2, दो: 2,
  three: 3, teen: 3, तीन: 3,
  four: 4, char: 4, chaar: 4, चार: 4,
  five: 5, paanch: 5, panch: 5, पांच: 5, पाँच: 5,
  six: 6, chhe: 6, che: 6, छह: 6, छः: 6,
  seven: 7, saat: 7, सात: 7,
  eight: 8, aath: 8, आठ: 8,
  nine: 9, nau: 9, नौ: 9,
  ten: 10, das: 10, दस: 10,
  fifteen: 15, pandrah: 15, पंद्रह: 15,
  twenty: 20, bees: 20, बीस: 20,
  "twenty five": 25, pachchis: 25, पच्चीस: 25,
  thirty: 30, tees: 30, तीस: 30,
  forty: 40, chalis: 40, चालीस: 40,
  fifty: 50, pachas: 50, pachaas: 50, पचास: 50,
  hundred: 100, sau: 100, सौ: 100,
  half: 0.5, aadha: 0.5, आधा: 0.5,
  "a couple of": 2, "a few": 3, kuch: 3,
  a: 1, an: 1,
};

const MULT: Record<string, number> = {
  thousand: 1000, hazaar: 1000, hazar: 1000, हज़ार: 1000, हजार: 1000, k: 1000,
  lakh: 100000, lac: 100000, lakhs: 100000, लाख: 100000,
  crore: 10000000, करोड़: 10000000,
  hundred: 100, sau: 100, सौ: 100,
};

function normalise(raw: string): string {
  let s = raw.toLowerCase();
  s = s.replace(/[०-९]/g, (d) => String(DEVANAGARI_DIGITS.indexOf(d)));
  s = s.replace(/(\d),(?=\d)/g, "$1");
  s = s.replace(/[₹]/g, " rs ");
  return s.replace(/\s+/g, " ").trim();
}

function toNumber(token: string): number | null {
  if (/^\d+(\.\d+)?$/.test(token)) return Number(token);
  return WORD_NUM[token] ?? null;
}

function findAmount(s: string): number | null {
  // "50000", "50 thousand", "fifty thousand", "do lakh", "2.5 lakh", "पचास हज़ार"
  const tokens = s.split(/[\s.,!?]+/).filter(Boolean);
  let best: number | null = null;
  for (let i = 0; i < tokens.length; i++) {
    const n = toNumber(tokens[i]);
    if (n === null || ["a", "an"].includes(tokens[i])) {
      // bare multiplier: "lakh rupaye" alone is ambiguous, skip
      continue;
    }
    const next = tokens[i + 1];
    let value = n;
    if (next && MULT[next]) {
      value = n * MULT[next];
      const after = tokens[i + 2];
      if (after && MULT[after] && MULT[after] > MULT[next]) value *= MULT[after];
    }
    // Skip numbers that are clearly times ("10 minutes", "2 hours")
    const unit = tokens[i + 1] ?? "";
    if (/^(min|minute|minutes|mins|minat|मिनट|hour|hours|hr|hrs|ghante|ghanta|घंटे|घंटा|day|days|din|दिन|week|weeks|hafte|हफ्ते)$/.test(unit)) continue;
    if (value >= 10 && (best === null || value > best)) best = value;
  }
  return best ? Math.round(best) : null;
}

function findRoute(s: string): Heard["route"] {
  if (/\b(upi|gpay|google pay|phonepe|phone pe|paytm upi|bhim|qr|scan)\b|यूपीआई/.test(s)) return "upi";
  if (/\b(card|debit card|credit card|atm|swipe|cvv)\b|कार्ड/.test(s)) return "card";
  if (/\b(net ?banking|neft|imps|rtgs|bank transfer|internet banking)\b|नेट बैंकिंग/.test(s)) return "netbanking";
  if (/\b(wallet|paytm|amazon pay|mobikwik)\b|वॉलेट/.test(s)) return "wallet";
  if (/\b(cash|cheque|check)\b|नकद|कैश/.test(s)) return "cash";
  return null;
}

function findMinutesAgo(s: string): number | null {
  if (/\b(just now|abhi abhi|abhi|right now)\b|अभी/.test(s)) return 2;
  const m = s.match(/(\d+(?:\.\d+)?|[a-zऀ-ॿ]+)\s*(minute|minutes|min|mins|minat|मिनट|hour|hours|hr|hrs|ghante|ghanta|घंटे|घंटा|day|days|din|दिन|week|weeks|hafte|हफ्ते)/);
  if (m) {
    const n = toNumber(m[1]) ?? (m[1] === "half" || m[1] === "aadha" || m[1] === "आधा" ? 0.5 : null);
    if (n !== null) {
      const u = m[2];
      if (/min|मिनट/.test(u)) return Math.round(n);
      if (/hour|hr|ghant|घंट/.test(u)) return Math.round(n * 60);
      if (/day|din|दिन/.test(u)) return Math.round(n * 1440);
      if (/week|haft|हफ्त/.test(u)) return Math.round(n * 10080);
    }
  }
  if (/\b(yesterday|kal)\b|कल/.test(s)) return 1440;
  if (/\b(this morning|today|aaj)\b|आज/.test(s)) return 300;
  if (/\b(last week|pichhle hafte)\b/.test(s)) return 7 * 1440;
  return null;
}

function findConsent(s: string): Heard["consent"] {
  if (/\b(i sent|i paid|i transferred|i shared (the )?otp|gave (the |him |her |them )?otp|told me to|asked me to|tricked|fooled|scam call|pretend|posing|maine bheja|maine bheje|maine diya|otp bata|otp de diya)\b|मैंने भेज|ओटीपी बता|मैंने दिया/.test(s)) return "deceived";
  if (/\b(without (my|me)|did not (do|share|approve)|didn't (do|share|approve)|never (shared|approved)|i didn't do anything|hacked|maine kuch nahi|bina bataye|apne aap)\b|मैंने कुछ नहीं|बिना/.test(s)) return "unauthorised";
  if (/\b(not sure|don't know|pata nahi)\b|पता नहीं/.test(s)) return "unsure";
  return null;
}

export function readSpoken(transcript: string, language: string): Heard {
  const s = normalise(transcript);
  return {
    transcript,
    language,
    amount: findAmount(s),
    route: findRoute(s),
    minutesAgo: findMinutesAgo(s),
    consent: findConsent(s),
    frozenAccount: /\b(account (is |got |has been )?(frozen|freeze|blocked|hold)|khata band|account band)\b|फ्रीज|खाता बंद/.test(s),
  };
}
