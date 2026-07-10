// The Great H40 Challenge — client-side question bank & grader.
// All correct answers and explanations live here in the browser now.

export const QUESTIONS = [
  { id: 1, type: "poll", timer: 30, points: 0, text: "Be honest — how well do you know the H40 family?",
    options: ["I could give the factory tour 😎","Pretty well, I've got the basics 👍","I know it's purple... 🟣","H-what now? 🙈"],
    correct: null, explanation: "Thanks for the honesty — let's see how you do! 🎯" },
  { id: 2, type: "single", timer: 30, points: 10, text: "The H40 name has been trusted on job sites for over...",
    options: ["30 years","40 years","50 years","65 years"], correct: 2,
    explanation: "50+ years of H40 — this adhesive is older than most of us taking this quiz. Respect your elders. 🙏" },
  { id: 3, type: "single", timer: 30, points: 10, text: "One member of the H40 family is the daredevil — it can bond tiles directly onto wood, metal, even PVC. Which one?",
    options: ["H40 Gel","H40 Tech","H40 Extreme","All three can"], correct: 2,
    explanation: "\"All three can\" was the trap! Only H40 Extreme (the reactive polyurethane one) handles wood, metal, PVC and rubber. Gel and Tech are heroes too — just not on these substrates." },
  { id: 4, type: "single", timer: 30, points: 10, text: "What's the signature innovation behind the entire H40 range?",
    options: ["Hybrid Resin Technology","Polymer-Crystal Technology","Gel Technology","Rapid-Set Technology"], correct: 2,
    explanation: "Gel Technology — Kerakoll's exclusive research into a gel-like mix that's soft and fluid under the trowel but holds the tile's weight without slipping. 😄" },
  { id: 5, type: "single", timer: 45, points: 10, text: "A tiler claims: \"With H40, I can start laying wall tiles from the TOP of the wall and work downwards.\" Your verdict?",
    options: ["Myth — no cement adhesive allows this","Myth — only possible with mechanical fixing","Fact — H40's no-slip gel holds tiles in place","Fact — but only for tiles under 30x30 cm"],
    correct: 2, explanation: "Fact, with no size asterisk! H40's thixo & fluid gel gives virtually zero vertical slip, so top-down laying is genuinely possible. Gravity has left the chat. 👋" },
  { id: 6, type: "single", timer: 45, points: 10, text: "\"Architects call me for large slabs and façades. I'm the most FLEXIBLE cement-based member of the family.\" Who am I?",
    options: ["H40 Gel — it's the flagship after all","H40 Tech","H40 Extreme — extreme means most flexible, right?","They're all equally flexible"],
    correct: 1, explanation: "H40 Tech! Extreme sounds like it should win, but it's a different category (reactive adhesive). Among the cement-based siblings, Tech is the ultra-flexible yoga master. 🧘" },
  { id: 7, type: "multi", timer: 45, points: 10, text: "Where can the H40 family confidently show up for work? Select ALL that apply.",
    options: ["Swimming pools","Large format tile","Heated floors","Directly over surfaces with rising damp"],
    correct: [0,1,2], explanation: "The range covers pools, large format tiles, heated floors, malls, terraces... but rising damp is the one enemy no adhesive should face. Substrate must be dry — always. That's the difference between a happy client and a callback. 📞" },
  { id: 8, type: "single", timer: 30, points: 10, text: "H40 Extreme gives the tiler ≈90 minutes of open time — roughly a full movie's runtime. How much do regular cementitious adhesives typically give?",
    options: ["10–15 minutes","20–35 minutes","45–60 minutes","Same, about 90 minutes"], correct: 1,
    explanation: "Most cementitious adhesives give ~20–35 minutes before a skin forms. Extreme's 90 minutes is nearly 3x that. 🎬" },
  { id: 9, type: "single", timer: 30, points: 10, text: "H40 comes in three variants. Which is the correct line-up?",
    options: ["Gel · Flex · Extreme","Gel · Tech · Ultra","Gel · Tech · Extreme","Gel · Pro · Extreme"], correct: 2,
    explanation: "Gel (the all-rounder), Tech (the flexible one), Extreme (the daredevil). 👨‍👩‍👦" },
  { id: 10, type: "single", timer: 30, points: 10, text: "Kerakoll is a certified B Corp — a rare credential for a construction chemicals company. But what does being a B Corp mean?",
    options: ["The company's products are certified carbon-neutral","The company meets ISO quality standards for manufacturing","The company is independently verified to meet high social and environmental performance standards — balancing profit with impact","The company's factories run entirely on renewable energy"],
    correct: 2, explanation: "Correct! B Corp certification is awarded by the non-profit B Lab, which audits a company's entire impact — workers, community, environment, customers, governance. It's not about one product or one factory; it's about how the whole business behaves. Fewer than 10,000 companies worldwide hold it, and very few in construction chemicals. That's why it's a powerful door-opener with green-building customers. 🌱" },
  { id: 11, type: "single", timer: 45, points: 10, text: "Client calls: \"Pool tiling with H40 Gel finished 3 days ago — pool party this weekend?\" What do you tell them?",
    options: ["Go ahead — 48 hours is enough","Wait 7 days to be safe","Hold it — pools need ~14–21 days before filling","Wait a full 28 days like concrete curing"],
    correct: 2, explanation: "~14–21 days before filling a pool. Not 7 (too early), not 28 (that's concrete's cure time — a clever trap for the civil engineers among you 😄). Save the client from a very expensive pool party." },
  { id: 12, type: "single", timer: 30, points: 10, text: "H40 Extreme's packaging has a sustainability story. What is it?",
    options: ["Buckets are biodegradable","Buckets use 50% less plastic by weight","Buckets are made of recycled plastic","Packaging is fully paper-based"],
    correct: 2, explanation: "Recycled plastic buckets — same strength and quality as virgin plastic, less waste. 🪴" },
  { id: 13, type: "single", timer: 30, points: 10, text: "What's the LARGEST tile slab format the H40 range officially handles?",
    options: ["1200 mm x 1200 mm","1600 mm x 3200 mm","3000 mm x 1500 mm","No limit"], correct: 2,
    explanation: "3000 x 1500 mm (300 x 150 cm) — bigger than your office desk! 'No limit' was tempting, but the documentation specifically covers slabs up to 300 x 150 cm. Large-format confidence is one of H40's biggest selling points." },
  { id: 14, type: "rapid", timer: 30, points: 15, text: "⚡ RAPID-FIRE (15 pts): Kerakoll's lab stresses H40 samples with heat, water, freezing and mechanical loads — all simultaneously, beyond standard limits. This methodology is called:",
    options: ["TSR — Total Stress Replication","SAS — Shock Absorbing System","LCS — Life Cycle Simulation","DST — Durability Stress Testing"],
    correct: 1, explanation: "SAS = Shock Absorbing System, designed by Kerakoll researchers to simulate the tiled system's ENTIRE life cycle. 😄" },
  { id: 15, type: "text", timer: 45, points: 0, text: "Which competitor name do you hear most on your sites/calls? (Type any name — optional)",
    options: [], correct: null, explanation: "Thanks — this field intel is gold for the team. 🕵️" },
];

export const MAX_SCORE = 135;

export function gradeAnswer(q, submitted) {
  if (q.type === "poll" || q.type === "text") return { correct: null, points: 0 };
  if (q.type === "multi") {
    const exp = new Set(q.correct || []);
    const got = new Set(Array.isArray(submitted) ? submitted : []);
    const ok = exp.size === got.size && [...exp].every((x) => got.has(x));
    return { correct: ok, points: ok ? q.points : 0 };
  }
  const ok = submitted === q.correct;
  return { correct: ok, points: ok ? q.points : 0 };
}
