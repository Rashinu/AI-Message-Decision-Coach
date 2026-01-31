# AI Message Decision Coach — Claude Code Master Spec (Non-Technical Founder Edition)
> Goal: Build and launch a B2C web app in ~10–14 days that helps users decide **what to reply**, **when to reply**, and **how to reply** (3 styles) by pasting messages.  
> Output: A production-ready MVP with payments, trial, privacy, and analytics so it can start earning money fast.

---

## 0) One-Sentence Product Definition
**This is not a chatbot.**  
This is a **decision assistant**: users paste a message they received → the app analyzes intent + risk → recommends **Reply / Wait / Don’t reply** → generates 3 reply options.

---

## 1) Success Criteria (What “Done” Means)
The MVP is considered complete only if:
1. A user can open the website, understand what it does in <10 seconds, and start using it.
2. A user can paste a message, pick a context, and get:
   - intent analysis
   - risk score (0–100)
   - decision: Reply / Wait / Don’t reply + recommended timing
   - 3 reply suggestions: Cool / Direct / Flirty
3. Usage is limited for free users (soft paywall).
4. Payment works (Stripe), including **14-day free trial**, and subscription status is enforced.
5. Privacy and disclaimers exist (not therapy, not medical/legal).
6. Deployed publicly (Vercel), with basic analytics.

---

## 2) Target Audience & Positioning (Critical)
### Target users
- People who overthink texts, feel anxious, fear embarrassment, or want better results in dating/relationships/social situations.

### Positioning (must be consistent everywhere)
- **Not**: “Chat with an AI about your relationship”
- **Yes**: “Before you send, check the risk and choose the best reply.”

### Strong value props
- “Avoid saying the wrong thing”
- “Reduce overthinking”
- “Get a confident reply in seconds”
- “Know whether to reply now or wait”

---

## 3) Competitive Baseline (CoupleAI) & How We Beat It
### What competitors often do (weak)
- Basic sentiment labels
- Generic advice
- Chatbot-style UX

### Our differentiators (must be implemented in MVP)
1. **Decision Engine**: Reply / Wait / Don’t + timing recommendation  
2. **Risk Score** with explanation  
3. **Context-first prompts** (dating, couple, conflict, first message, ghosted)  
4. **Action-oriented output**: no “therapy talk,” no fluff  
5. **Shareable results format** (later for marketing)

---

## 4) Tech Stack Decision (Keep it simple and fast)
### Recommended stack (fastest to launch)
- **Frontend + Backend:** Next.js (App Router) + TypeScript
- **Styling/UI:** Tailwind CSS + shadcn/ui components
- **Payments:** Stripe Checkout + webhooks
- **Auth:** Optional in MVP (email magic link) but recommended for subscriptions
- **Database:** Supabase (Postgres) for users + subscriptions + usage tracking
- **AI:** OpenAI API (or provider-agnostic wrapper)
- **Deployment:** Vercel
- **Analytics:** Plausible or PostHog (or Vercel Analytics)

### Should we use Supabase?
**Yes, use Supabase.**
Reason: Without a database, enforcing trials/subscriptions/usage is painful and insecure.
Supabase gives:
- Auth (optional but helpful)
- Postgres DB
- Easy hosting
- Minimal ops

If you absolutely want ultra-minimal:
- You can skip auth and store subscription status by Stripe customer email, but it will be fragile and easy to abuse.
**Conclusion:** Supabase is the right choice for this MVP.

---

## 5) Product Scope (MVP vs Later)
### MVP (must-have)
- Landing page
- App page (paste message → results)
- Context selector
- Decision + risk + explanation
- 3 reply suggestions
- Usage limits for free
- Pricing page
- Stripe subscription with trial
- Privacy policy + disclaimers
- Deployed + analytics

### V2 (after first revenue)
- Conversation memory (optional)
- “Relationship trend score” (7 days)
- Best time to reply predictions
- Scenario simulator

---

## 6) UX Requirements (Simple and Trustworthy)
### Core principle
**Minimal steps, maximum clarity.**

### Pages
1. `/` Landing  
2. `/app` Main tool  
3. `/pricing` Pricing + trial explanation  
4. `/account` Subscription status (optional)  
5. `/privacy`, `/terms`  
6. `/success`, `/cancel` (Stripe redirects)

### App page layout (mobile-first)
**Top:**
- Paste box (received message)
- Optional: “Your draft reply” (optional MVP)
- Context dropdown (Dating / Couple / Conflict / Ghosted / First message / Work-social)

**CTA:** “Analyze & Decide”

**Results card:**
- Risk score (0–100)
- Decision: Reply / Wait / Don’t + recommended time window
- Short reasoning bullets
- 3 reply suggestions with “Copy” buttons

**Paywall flow:**
- Free users get limited analyses (e.g., 3)
- When limit hit:
  - show pricing modal + CTA to start 14-day trial

### Tone & design
- Calm, clean, modern
- Avoid cringe “love guru” vibe
- More “coach” than “therapist”

---

## 7) Pricing & Monetization (MVP)
### Plan structure
- **Free:** 3 analyses total (lifetime) OR 3 per day (choose one; recommended: 3 total to push upgrade)
- **Pro:** $99/year (Most popular)
- **Premium:** $149/year (adds deeper analysis + priority)

### Trial
- 14-day free trial on Pro and Premium
- After trial ends → charge yearly
- Provide a reminder email if possible (later)

### Stripe setup
- Products:
  - Pro Yearly
  - Premium Yearly
- Both with 14-day trial
- Use Stripe Checkout (fastest)

---

## 8) Safety, Privacy, and Disclaimers (Required)
We must include:
- “Not therapy or professional advice.”
- “Don’t paste highly sensitive data.”
- “We do not store messages permanently” (implement: store nothing or store only anonymized metrics)
- Clear privacy policy.

---

## 9) System Architecture (How it works)
### High-level flow
1. User submits message + context
2. Backend calls AI for:
   - intent/tone analysis
   - risk assessment
   - reply suggestions
3. Backend runs Decision Engine rules on outputs
4. Return structured JSON to frontend
5. Frontend renders results
6. Usage count increments
7. If limit exceeded → paywall

### Components
- **Frontend (Next.js)**: UI + forms + results
- **API routes**:
  - `POST /api/analyze`
  - `POST /api/replies`
  - `GET /api/usage`
  - `POST /api/stripe/webhook`
- **Supabase**:
  - users
  - subscriptions
  - usage_events

### Data storage policy
- DO NOT store message content by default.
- Store:
  - user_id
  - timestamps
  - usage count
  - subscription status
  - optional: hashed message length only

---

## 10) Decision Engine (Core Differentiator)
### Inputs
- AI outputs:
  - tone label
  - intent label
  - confidence
  - risk factors
- Message length, punctuation, urgency cues

### Outputs
- Decision: `REPLY_NOW` / `WAIT` / `DO_NOT_REPLY`
- Recommended timing (minutes/hours)
- Risk score 0–100
- Explanation bullets

### Rule examples (keep simple)
- If tone is hostile + high risk → WAIT + de-escalation reply
- If tone is indifferent + user is chasing → WAIT
- If tone is warm + high intent → REPLY_NOW
- If message is a clear rejection → DO_NOT_REPLY

**Important:** Claude Code must implement rules but keep them understandable and adjustable.

---

## 11) AI Prompt System (Must be deterministic & structured)
### Golden rules
- Always output valid JSON
- No extra commentary
- No medical/therapy language
- Provide actionable, short suggestions

### Prompt modules
1. `analysis_prompt`: Identify tone/intent + key signals
2. `risk_prompt`: Estimate risk of replying now + risk factors
3. `replies_prompt`: Generate 3 replies in different styles

### Output JSON schema (example)
```json
{
  "tone": "warm|neutral|cold|hostile|flirty|uncertain",
  "intent": "interested|busy|testing|conflict|rejecting|unknown",
  "signals": ["..."],
  "risk_score": 0,
  "risk_factors": ["..."],
  "recommended_action": "reply_now|wait|do_not_reply",
  "recommended_wait_minutes": 0,
  "explanation": ["..."],
  "replies": {
    "cool": "...",
    "direct": "...",
    "flirty": "..."
  }
}
```

---

## 12) Database Schema (Supabase)
Claude Code should create:
### Tables
1. `profiles`
- `id` (uuid, matches auth user)
- `email`
- `created_at`

2. `subscriptions`
- `id`
- `user_id`
- `stripe_customer_id`
- `stripe_subscription_id`
- `plan` (free/pro/premium)
- `status` (active/trialing/canceled/past_due)
- `current_period_end`

3. `usage_events`
- `id`
- `user_id`
- `event_type` (analysis)
- `created_at`

### Usage rule
- If plan = free: allow 3 total analyses
- If plan = paid & status active/trialing: unlimited

---

## 13) Build Plan (Day-by-Day Execution)
> Claude Code should implement in this order. No skipping.

### Phase 1 — Project Setup (Day 1)
- Initialize Next.js + TypeScript + Tailwind
- Add shadcn/ui
- Basic routing pages
- Environment variables template

Deliverable:
- running local app with placeholder UI

### Phase 2 — UI Skeleton (Day 2)
- Landing page
- App page with input form + results placeholder
- Pricing page layout
Deliverable:
- usable UX without real logic

### Phase 3 — Supabase Setup (Day 3)
- Create Supabase project
- Add tables + RLS (simple)
- Add auth (email magic link) OR anonymous session with local usage (choose auth if possible)
Deliverable:
- user can sign in and usage can be tracked

### Phase 4 — AI Endpoints (Day 4)
- Implement `/api/analyze` and `/api/replies`
- Implement prompt system
- Return structured JSON
Deliverable:
- end-to-end analysis works locally

### Phase 5 — Decision Engine (Day 5)
- Implement rule-based decision post-processing
- Ensure output matches UI needs
Deliverable:
- results are consistent and actionable

### Phase 6 — Paywall & Usage Limits (Day 6)
- Implement usage counting + limit checks
- Show pricing modal after free limit reached
Deliverable:
- free users get blocked appropriately

### Phase 7 — Stripe (Day 7–8)
- Create Stripe products
- Checkout flow
- Webhook updates subscription in Supabase
- Test trial + activation
Deliverable:
- real payments working in test mode

### Phase 8 — Policies, FAQ, Trust (Day 9)
- Add Privacy, Terms, FAQ
- Add trust copy in app
Deliverable:
- ready for public users

### Phase 9 — Deploy (Day 10)
- Deploy on Vercel
- Setup env vars
- Configure Stripe webhooks for production
Deliverable:
- live site

### Phase 10 — Post-Launch Growth Hooks (Day 11–14)
- Add “Copy result” sharing
- Add simple referral CTA
- Add basic analytics events
Deliverable:
- ready for traffic + conversions

---

## 14) Acceptance Tests (Claude must run these)
1. User can sign up/log in
2. Free user can do exactly 3 analyses
3. 4th attempt triggers paywall
4. Paid user can do unlimited analyses
5. Stripe trial starts and ends correctly
6. Subscription cancellation updates access
7. No message content is stored

---

## 15) Content: Landing Page Copy Requirements
Landing page must include:
- Hero: “Before you send, check the risk.”
- 3 steps: paste → analyze → pick best reply
- Social proof placeholder
- Pricing CTA
- Privacy mention

---

## 16) Operational Checklist (Founder-friendly)
Before launch:
- domain connected
- Stripe live mode enabled
- webhook working
- analytics installed
- privacy/terms pages public
- support email created

---

## 17) Claude Code Instructions (How to behave)
Claude Code must:
- Make safe assumptions and proceed without asking many questions.
- Prefer simplest working implementation.
- Keep code readable and modular.
- Provide step-by-step run instructions after each major phase.
- Use environment variables and never hardcode keys.
- Prioritize shipping over perfection.

---

## 18) Deliverables Summary
Claude Code must output:
- Full Next.js project
- README with setup steps
- Supabase schema migrations (or SQL)
- Stripe webhook handler
- Working deployed build instructions

---

## 19) Next Step (What you do)
1. Copy this entire file into Claude Code as the “master spec”.
2. Tell Claude Code: “Implement this MVP in phases and do not stop until Phase 9 is done.”

---

END.
