import { useEffect, useRef, useState } from "react";
import "@/App.css";
import axios from "axios";
import { AnimatePresence, motion } from "framer-motion";
import StartScreen from "@/components/quiz/StartScreen";
import QuizScreen from "@/components/quiz/QuizScreen";
import FinalScreen from "@/components/quiz/FinalScreen";
import Leaderboard from "@/components/quiz/Leaderboard";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const STAGES = {
  START: "start",
  QUIZ: "quiz",
  FINAL: "final",
  LEADERBOARD: "leaderboard",
};

export default function App() {
  const [stage, setStage] = useState(STAGES.START);
  const [questions, setQuestions] = useState([]);
  const [player, setPlayer] = useState({ name: "", team: "", designation: "", location: "" });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const finishedRef = useRef(false);

  useEffect(() => {
    axios
      .get(`${API}/quiz/questions`)
      .then((r) => setQuestions(r.data.questions))
      .catch(() => toast.error("Could not load questions. Try refreshing."));
  }, []);

  const handleStart = ({ name, team, designation, location }) => {
    setPlayer({ name, team, designation, location });
    setStage(STAGES.QUIZ);
  };

  const handleFinish = async ({ sessionId, competitor }) => {
    if (finishedRef.current) return;   // guard against double submission
    finishedRef.current = true;
    setLoading(true);
    try {
      const res = await axios.post(`${API}/quiz/finish`, {
        session_id: sessionId,
        name: player.name,
        team: player.team,
        designation: player.designation,
        location: player.location,
        competitor: competitor || "",
        oneliner: "",
      });
      setResult(res.data);

      // Fire-and-forget direct mirror to Google Apps Script Web App
      // (separate from backend mirror; browser can't read the response with no-cors)
      try {
        fetch(
          "https://script.google.com/macros/s/AKfycbyOQSlduPRTqkErwEfVaWzs8RvLKVbHqufO6Lts4P-aW0Cn2eOq_4QQH3bqMBLE6Sqc/exec",
          {
            method: "POST",
            mode: "no-cors",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              fullName: player.name,
              designation: player.designation,
              department: player.team,
              location: player.location,
              score: res.data.score,
              correct: res.data.correct,
              competitor: competitor || "",
              oneLiner: "",
            }),
          }
        ).catch(() => {});
      } catch {
        // silent — do not block the UI
      }

      setStage(STAGES.FINAL);
    } catch (e) {
      toast.error("Could not submit your quiz. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleShowLeaderboard = () => setStage(STAGES.LEADERBOARD);
  const handlePlayAgain = () => {
    setResult(null);
    setPlayer({ name: "", team: "", designation: "", location: "" });
    finishedRef.current = false;   // allow next player to finish
    setStage(STAGES.START);
  };

  return (
    <div className="App noise-bg">
      <Toaster position="top-center" richColors />
      <div className="max-w-2xl mx-auto px-4 md:px-6 py-8 md:py-12 min-h-screen flex flex-col">
        <AnimatePresence mode="wait">
          {stage === STAGES.START && (
            <motion.div
              key="start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="flex-1 flex items-center"
            >
              <StartScreen onStart={handleStart} />
            </motion.div>
          )}

          {stage === STAGES.QUIZ && (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="flex-1"
            >
              <QuizScreen
                questions={questions}
                player={player}
                loading={loading}
                onFinish={handleFinish}
              />
            </motion.div>
          )}

          {stage === STAGES.FINAL && result && (
            <motion.div
              key="final"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="flex-1"
            >
              <FinalScreen
                player={player}
                result={result}
                onLeaderboard={handleShowLeaderboard}
                onPlayAgain={handlePlayAgain}
              />
            </motion.div>
          )}

          {stage === STAGES.LEADERBOARD && (
            <motion.div
              key="leaderboard"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="flex-1"
            >
              <Leaderboard onBack={handlePlayAgain} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
