# The Great H40 Challenge — PRD

## Problem Statement
Fun, game-show-style internal quiz for a company's Sales / Marketing / Spec / Product teams. 15 questions, one-at-a-time, 30s countdown per question. Server-graded (anti-cheat). Purple #6B2C5F + white theme. Optional Google Sheets mirror.

## Architecture
- **Backend**: FastAPI + MongoDB (motor). Server-side question bank in `quiz_config.py`. In-memory `SESSIONS` dict locks each player's answers as they lock them in — prevents peek-then-change tampering.
- **Frontend**: React (CRA) + TailwindCSS + Framer Motion. Fonts: Outfit (heading) + Nunito (body).
- **Routes** (all under `/api`):
  - `GET /quiz/questions` — public list (correct + explanation stripped)
  - `POST /quiz/start` — returns `session_id`
  - `POST /quiz/answer` — locks & grades one question, returns correct/explanation
  - `POST /quiz/finish` — saves result to DB, returns `result_id` + score + feedback list
  - `POST /quiz/pitch` — updates the oneliner on a saved result
  - `GET /leaderboard` — top 10 by score desc, earliest timestamp tiebreak
- **Sheets mirror**: `SHEETS_WEBHOOK_URL` env var (currently empty). When set, fire-and-forget POST after each finish + pitch save.

## User Personas
1. Sales / Marketing / Spec / Product employees playing the internal quiz on mobile or desktop.

## Core Requirements
- Start screen: Full Name + Team required, Start disabled until both.
- 15 questions server-sourced (no answers leaked to browser).
- 30s per-question timer that auto-locks on 0.
- Per-question ✅/❌ + one-liner explanation.
- Q14 = rapid-fire (15 pts). Other scored = 10. Q1 & Q15 = polls (0 pts). Max = 135.
- Ranks: 120–135 H40 Legend / 90–115 Gel Technology Guru / 60–85 Rising Spec Star / <60 Brochure Bootcamp Recruit.
- Top 10 leaderboard.

## Implemented (2026-02-06)
- Full backend with anti-cheat session grading.
- 15 questions loaded from v2 doc (Q8 correct = "10–15 minutes"; Q10 last = "GRIHA"; Q13 last = "No limit"; Q2 last = "65 years"; Q1 options with emojis).
- Full frontend flow: Start → Quiz → Final (animated score reveal + pitch input + review list) → Leaderboard.
- Google Sheets webhook wiring (env var, no URL yet).
- Testing agent: 100% backend + 100% frontend pass.

## Backlog / Next
- **P0** — Provide `SHEETS_WEBHOOK_URL` in backend/.env once Apps Script URL is known.
- **P1** — Add share result functionality (copy link / social card export).
- **P2** — Admin/CSV export endpoint for results.
- **P2** — Randomize question order per session (optional).
- **P2** — Confetti animation on H40 Legend rank.

## Test credentials
None (no auth in this app).
