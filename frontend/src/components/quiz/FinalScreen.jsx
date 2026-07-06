import { useEffect, useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import axios from "axios";
import { Trophy, Sparkles, RefreshCcw, ListOrdered, CheckCircle2, XCircle } from "lucide-react";
import { motion } from "framer-motion";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

function rankFor(score) {
  if (score >= 120) return { title: "H40 Legend", emoji: "🥇", tone: "gold" };
  if (score >= 90) return { title: "Gel Technology Guru", emoji: "🥈", tone: "silver" };
  if (score >= 60) return { title: "Rising Spec Star", emoji: "🥉", tone: "bronze" };
  return { title: "Brochure Bootcamp Recruit", emoji: "🌱", tone: "sprout" };
}

function useCountUp(target, durationMs = 1400) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let raf;
    const start = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(Math.round(target * eased));
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, durationMs]);
  return val;
}

export default function FinalScreen({ player, result, onLeaderboard, onPlayAgain }) {
  const rank = rankFor(result.score);
  const displayScore = useCountUp(result.score, 1500);
  const [oneliner, setOneliner] = useState("");
  const [pitchSaved, setPitchSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  const savePitch = async () => {
    if (!oneliner.trim() || !result?.result_id) return;
    setSaving(true);
    try {
      await axios.post(`${API}/quiz/pitch`, {
        result_id: result.result_id,
        oneliner: oneliner.trim(),
      });
      setPitchSaved(true);
    } catch {
      // silent — pitch is optional
    } finally {
      setSaving(false);
    }
  };

  return (
    <div data-testid="final-screen" className="w-full">
      <div className="bg-white border-2 border-gray-100 rounded-3xl p-8 md:p-12 shadow-[0_8px_40px_rgba(107,44,95,0.10)]">
        <div className="flex items-center gap-2 text-[#6B2C5F] mb-3">
          <Sparkles className="w-4 h-4" />
          <span className="text-xs font-bold uppercase tracking-[0.25em]">Final Score</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-black text-[#1A151A] leading-tight">
          Nice run, <span className="text-[#6B2C5F]">{player.name}</span>!
        </h1>

        <motion.div
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 160, damping: 14, delay: 0.1 }}
          className="mt-6 flex items-end gap-3"
        >
          <div
            data-testid="final-score"
            className="text-7xl md:text-8xl font-black rank-badge-shine leading-none"
          >
            {displayScore}
          </div>
          <div className="pb-3 text-2xl md:text-3xl font-bold text-[#665C66]">
            / {result.max_score}
          </div>
        </motion.div>

        <p className="mt-2 text-[#665C66] text-sm md:text-base font-semibold">
          {result.correct} correct answers · Team{" "}
          <span className="text-[#6B2C5F] font-bold">{player.team}</span>
        </p>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.9, type: "spring", stiffness: 140 }}
          className="mt-6 inline-flex items-center gap-3 px-5 py-3 rounded-2xl bg-gradient-to-r from-[#F5EAF1] via-[#FFF7DA] to-[#F5EAF1] border border-[#6B2C5F]/20"
        >
          <span className="text-3xl md:text-4xl" data-testid="rank-emoji">{rank.emoji}</span>
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#665C66]">
              Rank
            </div>
            <div data-testid="rank-title" className="text-lg md:text-xl font-black text-[#4A1E42]">
              {rank.title}
            </div>
          </div>
        </motion.div>

        {/* Pitch bonus */}
        <div className="mt-8">
          <label className="text-xs font-bold uppercase tracking-[0.2em] text-[#665C66]">
            Bonus round — your one-line pitch for H40 (optional)
          </label>
          <Textarea
            data-testid="oneliner-input"
            value={oneliner}
            onChange={(e) => setOneliner(e.target.value)}
            maxLength={280}
            placeholder="e.g. When gravity says 'no', H40 Gel says 'watch this'."
            className="mt-2 min-h-[90px] rounded-xl border-2 border-gray-200 focus:border-[#6B2C5F] bg-gray-50 focus:bg-white text-base font-semibold"
          />
          <div className="flex justify-between items-center mt-2 text-xs text-[#665C66]">
            <span>{pitchSaved ? "Pitch saved ✓" : "Bonus prize for the best line!"}</span>
            <div className="flex items-center gap-3">
              <span>{oneliner.length}/280</span>
              <button
                data-testid="save-pitch-button"
                onClick={savePitch}
                disabled={saving || !oneliner.trim() || pitchSaved}
                className="px-3 py-1.5 rounded-lg bg-[#6B2C5F] text-white font-bold text-xs uppercase tracking-wider disabled:opacity-40 hover:bg-[#8A397A] transition-colors"
              >
                {saving ? "Saving..." : pitchSaved ? "Saved" : "Save pitch"}
              </button>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            data-testid="see-leaderboard-button"
            onClick={onLeaderboard}
            className="h40-btn h-14 rounded-xl text-base md:text-lg flex items-center justify-center gap-2"
          >
            <ListOrdered className="w-5 h-5" />
            See Leaderboard
          </button>
          <button
            data-testid="play-again-button"
            onClick={onPlayAgain}
            className="h-14 rounded-xl text-base md:text-lg font-bold border-2 border-[#6B2C5F] text-[#6B2C5F] hover:bg-[#F5EAF1] transition-colors flex items-center justify-center gap-2"
          >
            <RefreshCcw className="w-5 h-5" />
            Play Again
          </button>
        </div>
      </div>

      {/* Review */}
      <div className="mt-6 bg-white border-2 border-gray-100 rounded-3xl p-6 md:p-8">
        <h3 className="text-lg md:text-xl font-black text-[#1A151A] mb-4">Question review</h3>
        <div className="space-y-3">
          {result.feedback.map((f, i) => {
            const isPoll = f.correct === null;
            const isCorrect = f.correct === true;
            const cls = isPoll
              ? "border-blue-200 bg-blue-50"
              : isCorrect
              ? "border-emerald-200 bg-emerald-50"
              : "border-red-200 bg-red-50";
            const Icon = isPoll ? Sparkles : isCorrect ? CheckCircle2 : XCircle;
            const iconColor = isPoll ? "text-blue-600" : isCorrect ? "text-emerald-600" : "text-red-600";
            return (
              <div
                key={f.id}
                data-testid={`review-q-${f.id}`}
                className={`flex items-start gap-3 p-4 rounded-2xl border-2 ${cls}`}
              >
                <Icon className={`w-5 h-5 shrink-0 mt-0.5 ${iconColor}`} />
                <div className="flex-1">
                  <div className="text-xs font-bold uppercase tracking-[0.18em] text-[#665C66]">
                    Q{f.id} · {isPoll ? "Poll" : isCorrect ? `+${f.points_awarded} pts` : "0 pts"}
                  </div>
                  <p className="text-sm md:text-base font-semibold text-[#1A151A] mt-1">
                    {f.explanation}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
