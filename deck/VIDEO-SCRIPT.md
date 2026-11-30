# Demo video, 2:30 max

Record with QuickTime (File > New Screen Recording, Options > Microphone: MacBook mic) or Cmd+Shift+5.
Use Chrome at http://localhost:3000. Upload to YouTube as **Unlisted**.

**0:00–0:20 · Problem**
"In Indian cyber fraud, the first hour decides if your money comes back. Over 60% is freezable in the first minutes, 5 to 10% after a week. But a victim gets a long typed form, in English, while they're panicking. Golden Hour lets you just speak."

**0:20–1:10 · The voice flow (the core, show it live)**
Click **Speak what happened** → **Tap and speak**. Say clearly:
> "Bees minute pehle mere account se pachaas hazaar rupaye UPI se gaye. Bank wala bankar call aaya tha, maine OTP bata diya."
Tap Stop. Point at: the transcript, the four answers filled from your voice (₹50,000 · UPI · 20 min ago · deceived), and the app saying the result aloud. Click **Open my action room**.

**1:10–1:45 · What the voice produced**
Recovery clock: "Here are my odds right now and what the next action buys." Money trail: "My money is still mostly in the first account." First action: call 1930, open the call script, switch to Hindi.
"Because I said I shared the OTP, it knows I was deceived, so the RBI zero-liability rule doesn't apply and speed is the only lever."

**1:45–2:10 · Second try in Hindi or a missing field**
Go back, speak only: "Do lakh card se gaye, maine kuch nahi kiya." Show that it asks the missing question ("When did it happen?") out loud.

**2:10–2:30 · How it's built**
"Runs with docker compose up and no keys: the browser's speech recognition plus a rules reader. With an OpenAI key, gpt-4o-transcribe understands any Indian language. The model only listens; every recommendation comes from a deterministic rules engine built on published law."
