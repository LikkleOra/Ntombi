# Veloris — Landing Page Build Brief

**Version 2 · 21 July 2026 · For: Claude Design**

---

## 0. OPEN DECISIONS — resolve before publish, not before build

The page can be built now. It cannot go live until these are closed. Build the slots; leave them honest.

| # | Decision | Blocks | Owner |
|---|---|---|---|
| 1 | Real per-call COGS, measured from 50+ live calls | Section 6 pricing | Thabiso |
| 2 | Delivery capacity per month, measured from build hours | Section 10 closing line | Thabiso |
| 3 | Proof numbers from first instrumented client | Section 5 | Thabiso |
| 4 | Product name "Ntombi" — confirmed deliberately, not by momentum | Whole page | Thabiso |

**Nothing in this brief should be published with an invented number in it.** Where a number is unknown, the build shows a visible placeholder, not a plausible guess.

---

## 1. WHAT THIS IS

A single-offer landing page for **Veloris**, a South African company that sells one product: an AI phone agent named **Ntombi** that answers calls for service businesses, books appointments, and never misses one.

This is not an agency site. It is a product page. One thing, three sizes, published prices.

**The page has one job:** get a service-business owner to book a free 20-minute missed-call audit.

**The page's role in the business right now:** it is a credibility artefact, not a traffic funnel. Visitors arrive having already spoken to someone. It exists to make a person who is already half-convinced feel safe. Design for scrutiny, not for capture.

---

## 2. NAMING ARCHITECTURE

| Name | What it is | How it's used |
|---|---|---|
| **Veloris** | The company | Wordmark, footer, legal |
| **Ntombi** | The product | "Meet Ntombi. She answers your phone." |
| **Rescue / Receptionist / Front Desk** | The three tiers | How much Ntombi does |

Ntombi is always "she." Never "the AI agent," never "the system," never "our solution."

**Pronunciation for any voice/audio element:** *n-TOM-bee*.

**Changed from v1:** the "rename her" feature is removed from Front Desk. If Ntombi is the product, a renameable Ntombi is just a generic voice agent with a skin, and the naming strategy collapses.

---

## 3. THE BUYER

A South African service-business owner whose hands are busy while the phone rings. Barber mid-fade. Physio mid-session. Panel beater under a bonnet. Events coordinator walking a client around a function room.

He does not have a receptionist, or he has one person who is also doing four other things.

He is not "an SME." He is not "a business." He is someone who saw four missed calls at 6pm and knows exactly what that cost him.

### On vertical neutrality — read this before writing copy

The page is **vertical-neutral by mechanism, vertical-specific by example.**

Neutral by mechanism means the headline and the offer describe a situation every one of these buyers recognises: *the phone rings when you can't answer it.* That is concrete and universal at the same time.

Neutral by vagueness is the failure mode and is forbidden. "We help businesses grow," "solutions for every industry," "whatever your sector" — if a line works because it commits to nothing, cut it.

**The tiers self-select by call volume, not industry.** A three-chair barbershop lands on Rescue. A hotel with conference facilities lands on Front Desk. Neither needs to be named in the headline for the right one to be obvious.

---

## 4. THE PAIN — use these, verbatim or close

- The phone rings mid-job. You can't stop.
- It rings again at 19:40 while you're locking up.
- Saturday you're three deep and it rings six times.
- At 23:00 you're on WhatsApp typing *"Sorry boss, missed your call — you still need a slot?"*
- Half of them never reply. They already booked somewhere else.
- **Nobody in this business loses money on the jobs they do. They lose it on the calls they don't answer.**

That last line is the thesis of the page.

---

## 5. PAGE STRUCTURE

### 5.1 — HERO

**Headline:**
> # Your hands are busy. The phone's ringing. They're already calling the next name on Google.

**Subhead:**
> Ntombi answers every call on the first ring, takes the booking, and puts it straight in your diary. Nights, weekends, and while you're working.

**Timing line:** Live in 14 days.

**Primary CTA:** `Find out what you're losing` → books the free audit
**Secondary CTA:** `Hear Ntombi answer` → plays a 40-second recorded call

Forbidden: "Never miss a lead again." "Transform your business with AI." "Growth systems."

**Build note on the secondary CTA:** this requires a real recorded call. If one doesn't exist yet, the button doesn't ship. Do not build a placeholder audio player with silence or a synthesised demo presented as real.

---

### 5.2 — SIGNATURE MOMENT

**A missed-call log that answers itself.**

Render a realistic phone call log — timestamps in mono, caller numbers, red "missed" markers. It should look like the screen the owner actually stares at.

On scroll into view, entries resolve one by one, top to bottom, staggered ~180ms: the red missed marker flips to green, and a line appears beneath each — *"Booked — Sat 10:30"*, *"Booked — Thu 16:00"*, *"Message taken"*.

A counter beneath tallies as it goes: **6 missed → 0 missed.**

One orchestrated moment. Respect `prefers-reduced-motion` — on reduced motion, show the resolved state immediately, no animation.

Use realistic SA mobile prefixes (`082`, `073`, `061`) and plausible timestamps clustered where the pain actually is: after 17:00 and on a Saturday. The realism is the whole point.

This replaces a hero image. No stock photo of a smiling receptionist. No floating 3D orb.

---

### 5.3 — WHO IT'S FOR (self-select strip)

Five short cards. The buyer finds his own sentence. No robot icons.

- **Barbershops & salons** — Saturday rush, six missed calls, six clients in someone else's chair
- **Physios & clinics** — every call during a session is a patient who booked elsewhere
- **Panel beaters & auto** — one missed quote is R8,000 gone
- **Plumbers & electricians** — you can't answer with your arm in a geyser
- **Venues & conference facilities** — the enquiry that came in at 19:00 is worth more than everything else on this list

**Changed from v1:** venues added. This is the vertical with the strongest arithmetic and live access, and it was missing.

---

### 5.4 — WHAT NTOMBI DOES

Six lines, plain, no feature-speak:

- Picks up on the first ring — 5pm, midnight, Sunday, public holidays
- Knows your prices, your staff, and your hours
- Takes the booking and writes it into your diary
- WhatsApps the caller a confirmation
- Sends anything unusual straight to you
- Texts you a summary at the end of every day

**Below this, one line:** Local number. Rands. Built in Johannesburg.

---

### 5.5 — PROOF

> ## ⚠️ RESERVED — DO NOT PUBLISH THE PAGE WITHOUT THIS FILLED IN
>
> **Design the slot. Leave it empty in the build.**
>
> Layout to accommodate two entries side by side, each in this shape:
>
> **[Client name] — [City]**
> Before: **[X]** calls a month went unanswered.
> After: **[Y]** recovered in 30 days. **R[Z]** that would have walked.
> *Owner contactable on request.*
>
> Frame by **mechanism** (calls recovered), never by industry. Mechanism travels across verticals; "a barbershop liked us" doesn't.
>
> **Two slots, deliberately.** One high-volume, low-value client and one low-volume, high-value client, side by side, is what makes a vertical-neutral page credible. One slot reads as a fluke.

Every other claim on this page is a promise. This is the only number. Build the slot so its absence is structurally obvious.

**No fallback.** Do not design a "trusted by" strip, a founder quote, or a stats bar to occupy this space in the interim. The gap is the point.

---

### 5.6 — PRICING

Published, in rands. Three columns. Middle emphasised, labelled **Most shops**.

> **⚠️ BUILD NOTE — PRICING IS NOT VALIDATED**
>
> The numbers below are **provisional and structurally different from v1**, which was underwater. Voice AI COGS run roughly R7–R11 per completed booking call once platform, speech-to-text, model, text-to-speech and telephony are totalled. v1's Receptionist tier priced 250 calls at R1,950/month against ~R2,000 of cost, and set overage *below* cost — a product that lost more money the more it was used.
>
> **The rule: price at 3–4× measured COGS, and never set overage below per-call cost.**
>
> Build the pricing table so every value is a single easily-edited constant. Assume these change.

| | **Rescue** | **Receptionist** ⭐ | **Front Desk** |
|---|---|---|---|
| Setup | R1,500 | R4,500 | R7,500 |
| Monthly | R950 | R3,950 | R6,950 |
| Calls included | 100 | 250 | 600 |
| Extra calls | R15 each | R18 each | R15 each |
| Live in | 48 hours | 14 days | 14 days |
| Pays for itself if it recovers | R950 of work a month | R3,950 of work a month | R6,950 of work a month |

**Changed from v1:** the "pays for itself at N bookings" row is gone. Bookings are worth R150 at a barbershop and R40,000 at a venue, so a booking count can't be stated on a vertical-neutral page without being wrong for most readers. Recovered revenue is true for everyone and lets the reader do their own division.

**Rescue** — Missed call fires an instant WhatsApp: apology, booking link, done. No voice.
**Receptionist** — Ntombi answers, books into your diary, confirms and reminds.
**Front Desk** — Plus multiple lines, no-show recovery, win-backs to clients gone six weeks, and a monthly report.

**Under the table:** No contracts. Cancel any month.

---

### 5.7 — GUARANTEES

Two, side by side, stated flatly:

> **Live in 14 days, or your setup fee back.**
>
> **Every forwarded call gets answered, or that month is free.**

**Then, in smaller text:**
> We don't guarantee how many people book. That's your prices, your chair, your reputation. We guarantee the phone gets answered — that's the part we control.

**Changed from v1:** the "answered inside 5 seconds" guarantee is removed. Two reasons. Mechanically, forwarding only fires after the owner's own line rings unanswered — typically 15–20 seconds — so the caller's real experience can never be 5 seconds, and the first client who times it catches you in a false claim. Commercially, it depends on MTN/Vodacom forwarding, load shedding and third-party uptime, none of which Veloris controls; one bad provider week and every client is owed a free month.

"Answered" is measurable, defensible, and still a strong claim.

The honesty paragraph underneath stays exactly as written. It is the highest-converting sentence on the page precisely because it gives something up.

---

### 5.8 — HOW IT WORKS

Numbering is appropriate here because it *is* a timeline.

**Day 1 — 20 minutes on the phone.** We ask about your hours, prices, and staff. That's your whole job.
**Days 2–10 — we build it.** Script, setup, diary, call forwarding. We deal with your network provider, not you.
**Days 11–14 — you test it.** Call your own shop. Listen to her work. Change anything you don't like.
**Day 14 — live.**

**Closing line:** Three things we need from you, total: approve the script, give us diary access, confirm the forwarding switch.

---

### 5.9 — FAQ

**What if she says something stupid to my client?**
You approve every word of the script before she goes live, and we sit with you through the first 20 calls. Anything she isn't sure about, she hands straight to you.

**Does my client know it's not a person?**
She introduces herself: *"You're through to [your shop] — this is Ntombi, the booking assistant. This call is recorded."* She doesn't pretend to be you.

**Are calls recorded, and where does that go?**
Yes — recorded and transcribed so you can check any booking. Callers are told at the start of every call. Recordings are yours, kept for 90 days, and deleted on request. We don't use them for anything else.

**I don't use a booking diary.**
We set one up during setup. No extra cost.

**Can I keep my number?**
Yes. Your number stays exactly as it is. Calls forward only when you don't answer.

**What if I want to cancel?**
Cancel any month. No lock-in. If she's not making you money you shouldn't be paying for her.

**What language does she speak?**
English today. If your callers switch between languages mid-sentence, she'll struggle — we'd rather tell you that now than after you've paid. Local language support is what we're building next.

**Changed from v1:** POPIA recording disclosure added to Ntombi's intro line and given its own FAQ entry. This is a legal requirement for recorded calls, and having a clean answer signals you're a real vendor rather than someone reselling a platform.

**Also changed:** the language answer no longer shrugs. Code-switching mid-call is normal in Joburg and this will be the most common objection. Naming the limitation before the buyer discovers it converts better than hiding it.

---

### 5.10 — CLOSING CTA

> ## Every missed call is a client sitting in someone else's chair.
>
> Twenty minutes, we go through your own call log together, and you'll know exactly what the last 30 days cost you. Free, no pitch.

`Find out what you're losing`

**Beneath, small:**
> ⚠️ PLACEHOLDER — do not publish until capacity is measured.
> `We take on [N] new clients a month. That's a delivery limit, not a sales tactic.`

**Changed from v1:** the audit description no longer says "we'll pull your last 30 days," which promised access to call records Veloris doesn't have. The revised line describes what actually happens in the room and is equally compelling.

**Also changed:** the client-per-month number is a marked placeholder. v1 stated a figure and then explicitly claimed it wasn't a sales tactic — which turns a guess into a lie. Publish the measured number or drop the line entirely.

---

## 6. VISUAL DIRECTION

**Ground it in the artefact this business is about: the phone screen and the call log.** Not abstract AI imagery. No neural networks, no glowing orbs, no circuit-board motifs, no purple-to-blue gradients, no robot illustrations.

### Palette — 5 values

| Role | Hex | Use |
|---|---|---|
| Ink | `#0F1412` | Text, headlines |
| Paper | `#F5F7F4` | Background (cool off-white — explicitly not cream) |
| Missed | `#D93B2B` | The red state. Sparingly, semantically only |
| Answered | `#12684A` | The green state. Deep, not acid |
| Steel | `#7C8B85` | Secondary text, rules, mono timestamps |

Red and green appear **only** to mean missed and answered. Never decoratively. That discipline is what makes the signature moment land.

Verify real contrast ratios on both states against Paper — the red in particular needs checking at body sizes.

### Type — three roles

- **Display:** a wide or heavy grotesque with real character. The headline should feel spoken, almost shouted. Set tight, large, sentence case. Not Inter. Not Poppins.
- **Body:** a humanist sans, generous line height, comfortable at 17–18px. This buyer may be reading on a cracked phone in bad light.
- **Utility:** a monospace, used *only* for timestamps, phone numbers, and call-log data. The mono is what makes the log read as real phone data rather than a graphic.

### Layout

Single column, generous vertical rhythm, full-bleed section breaks. Mobile-first and mobile-primary — most of this traffic is a phone in a shop, not a desktop.

Restraint everywhere except the call-log moment. That's the one place boldness gets spent.

---

## 7. LOGO

**Wordmark only. No symbol, no icon, no mark.**

Set "Veloris" in the display face, tracked slightly tight, in Ink on Paper. That's the entire logo.

If a lockup is needed, it's `Veloris` with `Ntombi` as a smaller product line beneath. Do not generate an abstract mark, a monogram, or an emblem.

---

## 8. WHAT NOT TO BUILD

- A services menu, or any second offer
- Website design, chatbots, social media, lead generation, or automation as separate offerings
- A capability list ("grounded in AI, engineering, programming, digital marketing")
- "We grow businesses and simplify things" or any variation
- Logo walls of tools used (OpenAI, Twilio, Vapi, etc.)
- Fake testimonials, fake logos, or placeholder client names presented as real
- A filler element occupying the empty proof slot
- Countdown timers or fabricated scarcity
- A "Contact us for pricing" tier
- Multilingual claims — English only, for now
- Stock photography of receptionists, headsets, or people pointing at screens
- Any statistic without a source Veloris can produce on request

---

## 9. VOICE

Plain, direct, spoken. The register of a competent person explaining something simple, not a brand explaining itself.

Sentence case throughout. Active voice. Short sentences. Specific over clever.

**Correct:** *You miss calls after 5pm. Those callers phone the next name on Google.*
**Wrong:** *Veloris leverages AI-driven voice technology to optimise customer acquisition.*

If a sentence could appear on any other AI company's website, delete it.

---

## 10. BUILD ORDER

1. Hero + signature call-log moment
2. Pricing
3. Guarantees
4. How it works
5. Who it's for
6. What Ntombi does
7. Proof slot (empty, designed)
8. FAQ
9. Closing CTA

Quality floor, unannounced: responsive to 360px, visible keyboard focus, reduced motion respected, real contrast ratios on the red and green states, every pricing value a single editable constant.
