import { useEffect, useRef, useState } from "react";
import "@/App.css";
import { AnimatePresence, motion } from "framer-motion";
import StartScreen from "@/components/quiz/StartScreen";
import QuizScreen from "@/components/quiz/QuizScreen";
import FinalScreen from "@/components/quiz/FinalScreen";
import Leaderboard from "@/components/quiz/Leaderboard";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";
import { QUESTIONS, MAX_SCORE } from "@/quiz/data";

const SHEET_URL =
  "https://script.google.com/macros/s/AKfycbx168iyVpue2qmQvq1mraNk-lqumYghzrHnEXpwd8vf6kFvUxgSpOQlqqEhqCxk6AIF/exec";

const STAGES = { START: "start", QUIZ: "quiz", FINAL: "final", LEADERBOARD: "leaderboard" };

export default function App() {
  const [stage, setStage] = useState(STAGES.START);
  const [player, setPlayer] = useState({ name: "", team: "", designation: "", location: "" });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const finishedRef = useRef(false);

  const handleStart = ({ name, team, designation, location }) => {
    setPlayer({ name, team, designation, location });
    setStage(STAGES.QUIZ);
  };

  const handleFinish = async ({ score, correct, competitor, oneliner, feedback }) => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setLoading(true);
    try {
      // Persist locally so leaderboard works without a backend
      try {
        const key = "h40_leaderboard";
        const existing = JSON.parse(localStorage.getItem(key) || "[]");
        existing.push({
          name: player.name, team: player.team, designation: player.designation,
          location: player.location, score, correct, competitor: competitor || "",
          oneliner: oneliner || "", timestamp: new Date().toISOString(),
        });
        localStorage.setItem(key, JSON.stringify(existing));
      } catch {}

      // ONE and only POST — to Google Apps Script
      try {
        fetch(SHEET_URL, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            fullName: player.name,
            designation: player.designation,
            department: player.team,
            location: player.location,
            score,
            correct,
            competitor: competitor || "",
            oneLiner: oneliner || "",
          }),
        }).catch(() => {});
      } catch { /* no-op */ }

      setResult({ score, correct, max_score: MAX_SCORE, feedback });
      setStage(STAGES.FINAL);
    } catch (e) {
      toast.error("Could not submit. Please try again.");
      finishedRef.current = false;
    } finally {
      setLoading(false);
    }
  };

  const handleShowLeaderboard = () => setStage(STAGES.LEADERBOARD);
  const handlePlayAgain = () => {
    setResult(null);
    setPlayer({ name: "", team: "", designation: "", location: "" });
    finishedRef.current = false;
    setStage(STAGES.START);
  };

  return (
    <div className="App noise-bg">
      <Toaster position="top-center" richColors />
      <div className="max-w-2xl mx-auto px-4 md:px-6 py-8 md:py-12 min-h-screen flex flex-col">
        <AnimatePresence mode="wait">
          {stage === STAGES.START && (
            <motion.div key="start" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.4 }} className="flex-1 flex items-center">
              <StartScreen onStart={handleStart} />
            </motion.div>
          )}
          {stage === STAGES.QUIZ && (
            <motion.div key="quiz" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.35 }} className="flex-1">
              <QuizScreen questions={QUESTIONS} player={player} loading={loading} onFinish={handleFinish} />
            </motion.div>
          )}
          {stage === STAGES.FINAL && result && (
            <motion.div key="final" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.4 }} className="flex-1">
              <FinalScreen player={player} result={result} onLeaderboard={handleShowLeaderboard} onPlayAgain={handlePlayAgain} />
            </motion.div>
          )}
          {stage === STAGES.LEADERBOARD && (
            <motion.div key="leaderboard" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.35 }} className="flex-1">
              <Leaderboard onBack={handlePlayAgain} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
