import { useEffect, useMemo, useRef, useState } from "react";
import axios from "axios";
import { Progress } from "@/components/ui/progress";
import {
  Clock,
  Zap,
  CheckCircle2,
  XCircle,
  MessageCircleQuestion,
  ArrowRight,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;
const DEFAULT_SECONDS = 30;

export default function QuizScreen({ questions, player, loading, onFinish }) {
  const [sessionId, setSessionId] = useState(null);
  const [idx, setIdx] = useState(0);
  const [selection, setSelection] = useState(null);
  const [submittedThisQ, setSubmittedThisQ] = useState(false);
  const [feedback, setFeedback] = useState(null); // { correct, correct_answer, explanation, points_awarded }
  const [timeLeft, setTimeLeft] = useState(DEFAULT_SECONDS);
  const [submitting, setSubmitting] = useState(false);
  const timerRef = useRef(null);
  const selectionRef = useRef(null);
  const submittedRef = useRef(false);

  const [competitor, setCompetitor] = useState("");
  const [oneliner, setOneliner] = useState("");
  const total = questions.length;
  const q = questions[idx];
  const perQSeconds = q?.timer || DEFAULT_SECONDS;

  // Start session once
  useEffect(() => {
    axios
      .post(`${API}/quiz/start`)
      .then((r) => setSessionId(r.data.session_id))
      .catch(() => toast.error("Could not start the quiz session."));
  }, []);

  const clearTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = null;
  };

  useEffect(() => {
    selectionRef.current = selection;
  }, [selection]);
  useEffect(() => {
    submittedRef.current = submittedThisQ;
  }, [submittedThisQ]);

  // Reset per question
  useEffect(() => {
    if (!q) return;
    setSubmittedThisQ(false);
    setFeedback(null);
    setSelection(q.type === "multi" ? [] : null);
    setTimeLeft(perQSeconds);

    clearTimer();
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearTimer();
          if (!submittedRef.current) {
            // auto-lock with whatever is selected (or null)
            void lockAnswer(true);
          }
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return clearTimer;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx, q?.id]);

  const handleSelect = (i) => {
    if (submittedThisQ) return;
    if (q.type === "multi") {
      setSelection((prev) => {
        const arr = Array.isArray(prev) ? [...prev] : [];
        const at = arr.indexOf(i);
        if (at >= 0) arr.splice(at, 1);
        else arr.push(i);
        return arr;
      });
    } else {
      setSelection(i);
    }
  };

  const canSubmit = useMemo(() => {
    if (submittedThisQ) return false;
    if (q?.type === "text") return true;
    if (q?.type === "multi") return Array.isArray(selection) && selection.length > 0;
    return selection !== null && selection !== undefined;
  }, [q, selection, submittedThisQ]);

  const lockAnswer = async (auto = false) => {
    if (submittedRef.current) return;
    if (!sessionId) return;
    clearTimer();
    setSubmittedThisQ(true);
    setSubmitting(true);

    // Q15 (text input): competitor state already holds the typed value;
    // skip the /quiz/answer call and just show a friendly acknowledgement.
    if (q.type === "text") {
      setFeedback({
        correct: null,
        explanation: "Thanks — this field intel is gold for the team. 🕵️",
        points_awarded: 0,
      });
      setSubmitting(false);
      return;
    }

    const answerToSend = auto
      ? selectionRef.current ?? (q.type === "multi" ? [] : null)
      : selection;
    try {
      const res = await axios.post(`${API}/quiz/answer`, {
        session_id: sessionId,
        question_id: q.id,
        answer: answerToSend,
      });
      setFeedback(res.data);
    } catch {
      toast.error("Could not save your answer.");
      setFeedback({ correct: null, explanation: "Could not grade this one.", points_awarded: 0 });
    } finally {
      setSubmitting(false);
    }
  };

  const handleNext = async () => {
    if (idx < total - 1) {
      setIdx((i) => i + 1);
      return;
    }
    if (submitting) return;
    setSubmitting(true);
    await onFinish({ sessionId, competitor, oneliner });
  };

  if (!q || !sessionId) {
    return (
      <div className="flex items-center justify-center h-full text-[#665C66]">
        <Loader2 className="w-6 h-6 animate-spin mr-2" />
        Loading quiz...
      </div>
    );
  }

  const timerPct = (timeLeft / perQSeconds) * 100;
  const urgent = timeLeft <= 5 && !submittedThisQ;
  const isPoll = q.type === "poll" || q.type === "text";
  const isCorrect = feedback?.correct === true;
  const isWrong = feedback?.correct === false;
  const correctIdx = feedback?.correct_answer;

  return (
    <div data-testid="quiz-screen" className="w-full">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white/85 backdrop-blur-md -mx-4 md:-mx-6 px-4 md:px-6 pb-4 pt-2">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2 text-[#6B2C5F] font-bold">
            <span data-testid="question-counter" className="text-sm md:text-base">
              Question {idx + 1}{" "}
              <span className="text-[#665C66] font-semibold">/ {total}</span>
            </span>
          </div>
          <div
            data-testid="question-timer"
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full font-bold text-sm ${
              urgent ? "bg-red-50 text-red-600 timer-urgent" : "bg-[#FFF7DA] text-[#8A6D00]"
            }`}
          >
            <Clock className="w-4 h-4" />
            {timeLeft}s
          </div>
        </div>
        <Progress
          data-testid="quiz-progress"
          value={((idx + (submittedThisQ ? 1 : 0)) / total) * 100}
          className="h-2 bg-gray-100"
        />
        <div className="mt-2 h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
          <div
            className={`h-full transition-all duration-1000 ease-linear ${
              urgent ? "bg-red-500" : "bg-[#FFD700]"
            }`}
            style={{ width: `${timerPct}%` }}
          />
        </div>
      </div>

      {/* Question card */}
      <div className="bg-white border-2 border-gray-100 rounded-3xl p-6 md:p-8 mt-6 shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
        <div className="flex items-center gap-2 mb-3">
          {q.type === "poll" && (
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-blue-600 bg-blue-50 rounded-full px-3 py-1">
              <MessageCircleQuestion className="w-3.5 h-3.5" /> Poll · 0 pts
            </span>
          )}
          {q.type === "multi" && (
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#6B2C5F] bg-[#F5EAF1] rounded-full px-3 py-1">
              Multi-select · {q.points} pts
            </span>
          )}
          {q.type === "single" && (
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#8A6D00] bg-[#FFF7DA] rounded-full px-3 py-1">
              {q.points} pts
            </span>
          )}
          {q.type === "text" && (
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-blue-600 bg-blue-50 rounded-full px-3 py-1">
              <MessageCircleQuestion className="w-3.5 h-3.5" /> Field intel · 0 pts (optional)
            </span>
          )}
          {q.type === "rapid" && (
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-white bg-[#6B2C5F] rounded-full px-3 py-1">
              <Zap className="w-3.5 h-3.5" /> Rapid-fire · {q.points} pts
            </span>
          )}
        </div>

        <h2
          data-testid="question-text"
          className="text-xl md:text-2xl lg:text-3xl font-bold text-[#1A151A] leading-snug"
        >
          {q.text}
        </h2>

        <div className="mt-6 space-y-3">
          {q.type === "text" ? (
            <input
              data-testid="competitor-input"
              type="text"
              value={competitor}
              onChange={(e) => setCompetitor(e.target.value)}
              disabled={submittedThisQ}
              placeholder="e.g. Weber, ROFF, MYK Laticrete, Ardex Endura, Mapei..."
              maxLength={80}
              className="w-full h-14 px-4 rounded-xl border-2 border-gray-200 focus:border-[#6B2C5F] bg-gray-50 focus:bg-white text-base md:text-lg font-semibold outline-none"
            />
          ) : (
            q.options.map((opt, i) => {
            const selected =
              q.type === "multi"
                ? Array.isArray(selection) && selection.includes(i)
                : selection === i;
            const locked = submittedThisQ;
            let stateCls = "";
            if (locked && !isPoll && feedback) {
              const correctSet =
                q.type === "multi"
                  ? new Set(Array.isArray(correctIdx) ? correctIdx : [])
                  : new Set([correctIdx]);
              const isThisCorrect = correctSet.has(i);
              if (isThisCorrect) stateCls = "correct";
              else if (selected) stateCls = "wrong";
            } else if (selected) {
              stateCls = "selected";
            }
            return (
              <button
                key={i}
                data-testid={`option-${i}`}
                onClick={() => handleSelect(i)}
                disabled={locked}
                className={[
                  "option-card w-full text-left p-4 md:p-5 rounded-2xl font-semibold text-base md:text-lg flex items-center gap-3",
                  stateCls,
                  locked ? "locked" : "",
                ].join(" ")}
              >
                {q.type === "multi" ? (
                  <span
                    className={[
                      "w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0",
                      selected
                        ? "bg-[#6B2C5F] border-[#6B2C5F] text-white"
                        : "border-gray-300 bg-white",
                    ].join(" ")}
                    aria-hidden="true"
                  >
                    {selected && <CheckCircle2 className="w-3.5 h-3.5" />}
                  </span>
                ) : (
                  <span
                    className={[
                      "w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs font-bold shrink-0",
                      stateCls === "correct"
                        ? "bg-emerald-500 border-emerald-500 text-white"
                        : stateCls === "wrong"
                        ? "bg-red-500 border-red-500 text-white"
                        : selected
                        ? "bg-[#6B2C5F] border-[#6B2C5F] text-white"
                        : "border-gray-300 text-gray-500",
                    ].join(" ")}
                  >
                    {String.fromCharCode(65 + i)}
                  </span>
                )}
                <span className="flex-1">{opt}</span>
                {locked && !isPoll && feedback && (
                  <>
                    {(q.type === "multi"
                      ? new Set(Array.isArray(correctIdx) ? correctIdx : []).has(i)
                      : correctIdx === i) && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    )}
                    {selected &&
                      !(q.type === "multi"
                        ? new Set(Array.isArray(correctIdx) ? correctIdx : []).has(i)
                        : correctIdx === i) && (
                        <XCircle className="w-5 h-5 text-red-600 shrink-0" />
                      )}
                  </>
                )}
              </button>
            );
          })
          )}
        </div>

        {submittedThisQ && feedback && (
          <div
            data-testid="answer-feedback"
            className={[
              "mt-5 flex items-start gap-3 p-4 rounded-xl border-2",
              isPoll
                ? "bg-blue-50 border-blue-200"
                : isCorrect
                ? "bg-emerald-50 border-emerald-200"
                : "bg-red-50 border-red-200",
            ].join(" ")}
          >
            {isPoll ? (
              <MessageCircleQuestion className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
            ) : isCorrect ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            ) : (
              <XCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
            )}
            <div className="flex-1">
              <div
                className={[
                  "text-xs font-bold uppercase tracking-[0.18em] mb-1",
                  isPoll
                    ? "text-blue-700"
                    : isCorrect
                    ? "text-emerald-700"
                    : "text-red-700",
                ].join(" ")}
              >
                {isPoll
                  ? "Response recorded"
                  : isCorrect
                  ? `Correct! +${feedback.points_awarded} pts`
                  : isWrong
                  ? "Not quite — the correct answer is highlighted"
                  : "Answer locked"}
              </div>
              <p className="text-sm md:text-base font-semibold text-[#1A151A]">
                {feedback.explanation}
              </p>
            </div>
          </div>
        )}

        {submittedThisQ && idx === total - 1 && (
          <div className="mt-5 p-4 rounded-xl border-2 border-[#6B2C5F]/20 bg-[#F5EAF1]">
            <label className="text-xs font-bold uppercase tracking-[0.2em] text-[#665C66]">
              Bonus round — your one-line pitch for H40 (optional)
            </label>
            <textarea
              data-testid="oneliner-input"
              value={oneliner}
              onChange={(e) => setOneliner(e.target.value)}
              maxLength={280}
              placeholder="e.g. When gravity says 'no', H40 Gel says 'watch this'."
              className="mt-2 w-full min-h-[80px] rounded-xl border-2 border-white focus:border-[#6B2C5F] bg-white text-base font-semibold p-3 outline-none"
            />
            <div className="text-xs text-[#665C66] text-right mt-1">{oneliner.length}/280</div>
          </div>
        )}

        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          {!submittedThisQ ? (
            <button
              data-testid="lock-answer-button"
              disabled={!canSubmit || submitting}
              onClick={() => lockAnswer(false)}
              className="h40-btn w-full h-14 rounded-xl text-base md:text-lg flex items-center justify-center gap-2"
            >
              {submitting ? <Loader2 className="w-5 h-5 animate-spin" /> : "Lock it in"}
            </button>
          ) : (
            <button
              data-testid="next-question-button"
              onClick={handleNext}
              disabled={loading || submitting}
              className="h40-btn w-full h-14 rounded-xl text-base md:text-lg flex items-center justify-center gap-2"
            >
              {loading || submitting ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  {idx < total - 1 ? "Next question" : "See my score"}
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          )}
        </div>
      </div>

      <p className="text-xs text-center text-[#665C66] mt-4">
        Playing as <b className="text-[#1A151A]">{player.name}</b> · Team{" "}
        <b className="text-[#6B2C5F]">{player.team}</b>
      </p>
    </div>
  );
}
