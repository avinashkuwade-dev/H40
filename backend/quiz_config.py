"""
The Great H40 Challenge — server-side question bank.
Correct answers live ONLY here on the server. Never expose the `correct` /
`explanation` fields to the client until after grading.

Question types:
  - "single": one correct option (index) -> 10 pts
  - "multi":  list of correct indices -> 10 pts (all-or-nothing)
  - "poll":   ungraded self-report -> 0 pts
  - "rapid":  single-answer worth 15 pts (Q14)

Max score: 12 * 10 + 1 * 15 = 135
"""

QUESTIONS = [
    {
        "id": 1,
        "timer": 30,
        "type": "poll",
        "points": 0,
        "text": "Be honest — how well do you know the H40 family?",
        "options": [
            "I could give the factory tour 😎",
            "Pretty well, I've got the basics 👍",
            "I know it's purple... 🟣",
            "H-what now? 🙈",
        ],
        "correct": None,
        "explanation": "Thanks for the honesty — let's see how you do! 🎯",
    },
    {
        "id": 2,
        "timer": 30,
        "type": "single",
        "points": 10,
        "text": "The H40 name has been trusted on job sites for over...",
        "options": ["30 years", "40 years", "50 years", "65 years"],
        "correct": 2,
        "explanation": "50+ years of H40 — this adhesive is older than most of us taking this quiz. Respect your elders. 🙏",
    },
    {
        "id": 3,
        "timer": 30,
        "type": "single",
        "points": 10,
        "text": "One member of the H40 family is the daredevil — it can bond tiles directly onto wood, metal, even PVC. Which one?",
        "options": ["H40 Gel", "H40 Tech", "H40 Extreme", "All three can"],
        "correct": 2,
        "explanation": '"All three can" was the trap! Only H40 Extreme (the reactive polyurethane one) handles wood, metal, PVC and rubber. Gel and Tech are heroes too — just not on these substrates.',
    },
    {
        "id": 4,
        "timer": 30,
        "type": "single",
        "points": 10,
        "text": "What's the signature innovation behind the entire H40 range?",
        "options": [
            "Hybrid Resin Technology",
            "Polymer-Crystal Technology",
            "Gel Technology",
            "Rapid-Set Technology",
        ],
        "correct": 2,
        "explanation": "Gel Technology — Kerakoll's exclusive research into a gel-like mix that's soft and fluid under the trowel but holds the tile's weight without slipping. If you picked one of the others... they do sound convincing, don't they? 😄",
    },
    {
        "id": 5,
        "timer": 45,
        "type": "single",
        "points": 10,
        "text": "A tiler claims: \"With H40, I can start laying wall tiles from the TOP of the wall and work downwards.\" Your verdict?",
        "options": [
            "Myth — no cement adhesive allows this",
            "Myth — only possible with mechanical fixing",
            "Fact — H40's no-slip gel holds tiles in place",
            "Fact — but only for tiles under 30x30 cm",
        ],
        "correct": 2,
        "explanation": "Fact, with no size asterisk! H40's thixo & fluid gel gives virtually zero vertical slip, so top-down laying is genuinely possible. The \"only small tiles\" option was the trap. Gravity has left the chat. 👋",
    },
    {
        "id": 6,
        "timer": 45,
        "type": "single",
        "points": 10,
        "text": '"Architects call me for large slabs and façades. I\'m the most FLEXIBLE cement-based member of the family." Who am I?',
        "options": [
            "H40 Gel — it's the flagship after all",
            "H40 Tech",
            "H40 Extreme — extreme means most flexible, right?",
            "They're all equally flexible",
        ],
        "correct": 1,
        "explanation": "H40 Tech! Tricky one — Extreme sounds like it should win, but it's a different category (reactive adhesive). Among the cement-based siblings, Tech is the ultra-flexible yoga master. 🧘 Gel is flexible; Tech is MORE flexible.",
    },
    {
        "id": 7,
        "timer": 45,
        "type": "multi",
        "points": 10,
        "text": "Where can the H40 family confidently show up for work? Select ALL that apply.",
        "options": [
            "Swimming pools",
            "High-rise façades",
            "Heated floors",
            "Directly over surfaces with rising damp",
        ],
        "correct": [0, 1, 2],
        "explanation": "The range covers pools, façades, heated floors, malls, terraces... but rising damp is the one enemy no adhesive should face. Substrate must be dry — always. That's the difference between a happy client and a callback. 📞",
    },
    {
        "id": 8,
        "timer": 30,
        "type": "single",
        "points": 10,
        "text": "H40 Extreme gives the tiler ≈90 minutes of open time — roughly a full movie's runtime. How much do regular cementitious adhesives typically give?",
        "options": [
            "10–15 minutes",
            "20–35 minutes",
            "45–60 minutes",
            "Same, about 90 minutes",
        ],
        "correct": 1,
        "explanation": "Most cementitious adhesives give ~20–35 minutes before a skin forms. Extreme's 90 minutes is nearly 3x that — while others rush the tiler, Extreme lets them finish the whole movie. 🎬",
    },
    {
        "id": 9,
        "timer": 30,
        "type": "single",
        "points": 10,
        "text": "H40 comes in three variants. Which is the correct line-up?",
        "options": [
            "Gel · Flex · Extreme",
            "Gel · Tech · Ultra",
            "Gel · Tech · Extreme",
            "Gel · Pro · Extreme",
        ],
        "correct": 2,
        "explanation": "Gel (the all-rounder), Tech (the flexible one), Extreme (the daredevil). If you sell it, spec it or market it — this trio should roll off the tongue. 👨‍👩‍👦",
    },
    {
        "id": 10,
        "timer": 30,
        "type": "single",
        "points": 10,
        "text": "Kerakoll holds a rare sustainability credential for a construction chemicals company. Which one?",
        "options": [
            "Carbon Neutral certification",
            "LEED Platinum certification",
            "B Corp certification",
            "GRIHA certification",
        ],
        "correct": 2,
        "explanation": "B Corp certified — awarded by B Lab for high social & environmental performance standards. The others are real certifications (that's why they sound right!), but B Corp is ours. Great door-opener with green-building architects.",
    },
    {
        "id": 11,
        "timer": 45,
        "type": "single",
        "points": 10,
        "text": 'Client calls: "Pool tiling with H40 Gel finished 3 days ago — pool party this weekend?" What do you tell them?',
        "options": [
            "Go ahead — 48 hours is enough",
            "Wait 7 days to be safe",
            "Hold it — pools need ~14 days before filling",
            "Wait a full 28 days like concrete curing",
        ],
        "correct": 2,
        "explanation": "~14 days before filling a pool. Not 7 (too early), not 28 (that's concrete's cure time — a clever trap for the civil engineers among you 😄). Save the client from a very expensive pool party.",
    },
    {
        "id": 12,
        "timer": 30,
        "type": "single",
        "points": 10,
        "text": "H40 Extreme's packaging has a sustainability story. What is it?",
        "options": [
            "Buckets are biodegradable",
            "Buckets use 50% less plastic by weight",
            "Buckets are made of recycled plastic",
            "Packaging is fully paper-based",
        ],
        "correct": 2,
        "explanation": "Recycled plastic buckets — same strength and quality as virgin plastic, less waste. The other options sound like plausible eco-claims, which is exactly why you should know the real one before an architect asks. 🪴",
    },
    {
        "id": 13,
        "timer": 30,
        "type": "single",
        "points": 10,
        "text": "What's the LARGEST slab format the H40 range officially handles?",
        "options": [
            "120 x 120 cm",
            "160 x 320 cm",
            "300 x 150 cm",
            "No limit",
        ],
        "correct": 2,
        "explanation": '300x150 cm — bigger than your office desk! "No limit" was tempting, but the documentation specifically covers up to 300x150 cm slabs. Large-format confidence is one of H40\'s biggest selling points.',
    },
    {
        "id": 14,
        "timer": 30,
        "type": "rapid",
        "points": 15,
        "text": "⚡ RAPID-FIRE (15 pts): Kerakoll's lab stresses H40 samples with heat, water, freezing and mechanical loads — all simultaneously, beyond standard limits. This methodology is called:",
        "options": [
            "TSR — Total Stress Replication",
            "SAS — Shock Absorbing System",
            "LCS — Life Cycle Simulation",
            "DST — Durability Stress Testing",
        ],
        "correct": 1,
        "explanation": "SAS = Shock Absorbing System, designed by Kerakoll researchers to simulate the tiled system's ENTIRE life cycle. The other acronyms sound legit (we made them up 😄) — SAS is the story worth telling architects.",
    },
    {
        "id": 15,
        "timer": 30,
        "type": "poll",
        "points": 0,
        "text": "Which competitor name do you hear most on your sites/calls?",
        "options": ["ROFF", "MYK Laticrete", "Weber", "Ardex Endura", "Mapie"],
        "correct": None,
        "explanation": "Thanks — this field intel is gold for the team. 🕵️",
    },
]


def public_questions():
    """Return questions with correct answers & explanations stripped."""
    out = []
    for q in QUESTIONS:
        out.append(
            {
                "id": q["id"],
                "type": q["type"],
                "points": q["points"],
                "timer": q.get("timer", 30),
                "text": q["text"],
                "options": q["options"],
            }
        )
    return out


def grade(answers):
    """
    answers: list of dicts { "id": int, "answer": int | list[int] | None }
    Returns (score, correct_count, per_question_feedback[])
    """
    submitted_by_id = {a["id"]: a.get("answer") for a in answers}

    score = 0
    correct_count = 0
    feedback = []

    for q in QUESTIONS:
        submitted = submitted_by_id.get(q["id"])
        is_correct = None
        awarded = 0

        if q["type"] == "poll":
            is_correct = None  # ungraded
        elif q["type"] == "multi":
            expected = set(q["correct"] or [])
            got = set(submitted) if isinstance(submitted, list) else set()
            is_correct = got == expected
            if is_correct:
                awarded = q["points"]
                correct_count += 1
        else:  # single | rapid
            is_correct = submitted == q["correct"]
            if is_correct:
                awarded = q["points"]
                correct_count += 1

        score += awarded
        feedback.append(
            {
                "id": q["id"],
                "correct": is_correct,
                "correct_answer": q["correct"],
                "explanation": q["explanation"],
                "points_awarded": awarded,
            }
        )

    return score, correct_count, feedback
