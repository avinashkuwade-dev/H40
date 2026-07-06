import { useEffect, useState } from "react";
import axios from "axios";
import { ArrowLeft, Loader2, Trophy, Medal } from "lucide-react";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export default function Leaderboard({ onBack }) {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);

  useEffect(() => {
    axios
      .get(`${API}/leaderboard`)
      .then((r) => setRows(r.data.leaderboard || []))
      .catch(() => setErr("Could not load leaderboard."))
      .finally(() => setLoading(false));
  }, []);

  const medal = (i) => {
    if (i === 0) return { icon: "🥇", cls: "from-yellow-100 to-transparent border-l-4 border-yellow-400" };
    if (i === 1) return { icon: "🥈", cls: "from-gray-100 to-transparent border-l-4 border-gray-400" };
    if (i === 2) return { icon: "🥉", cls: "from-orange-100 to-transparent border-l-4 border-orange-400" };
    return { icon: `#${i + 1}`, cls: "" };
  };

  return (
    <div data-testid="leaderboard-screen" className="w-full">
      <div className="bg-white border-2 border-gray-100 rounded-3xl p-6 md:p-8 shadow-[0_8px_40px_rgba(107,44,95,0.10)]">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Trophy className="w-6 h-6 text-[#6B2C5F]" />
            <h2 className="text-2xl md:text-3xl font-black text-[#1A151A]">Top 10</h2>
          </div>
          <button
            data-testid="leaderboard-back-button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#6B2C5F] hover:bg-[#F5EAF1] px-3 py-2 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
        </div>

        {loading && (
          <div className="flex items-center gap-2 text-[#665C66] py-8 justify-center">
            <Loader2 className="w-5 h-5 animate-spin" />
            Loading...
          </div>
        )}
        {err && <p className="text-red-600 font-semibold">{err}</p>}

        {!loading && !err && rows.length === 0 && (
          <p className="text-[#665C66] font-semibold py-8 text-center">
            No scores yet — be the first! 🚀
          </p>
        )}

        <div className="space-y-2.5">
          {rows.map((r, i) => {
            const m = medal(i);
            return (
              <div
                key={i}
                data-testid={`leaderboard-row-${i}`}
                className={`flex items-center justify-between p-4 rounded-2xl border border-gray-100 bg-gradient-to-r ${m.cls} ${
                  i < 3 ? "" : "bg-white"
                }`}
              >
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <div className="w-9 h-9 shrink-0 rounded-xl bg-white border border-gray-200 flex items-center justify-center font-bold text-sm text-[#4A1E42]">
                    {m.icon}
                  </div>
                  <div className="min-w-0">
                    <div className="font-bold text-[#1A151A] truncate">{r.name}</div>
                    <div className="text-xs text-[#665C66] font-semibold">
                      {r.team} · {r.correct} correct
                    </div>
                  </div>
                </div>
                <div className="text-2xl md:text-3xl font-black text-[#6B2C5F] tabular-nums">
                  {r.score}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
