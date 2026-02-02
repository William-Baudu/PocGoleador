"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Trophy, Clock } from "lucide-react";
import { QuestionCard } from "@/components/QuestionCard";
import { Timer } from "@/components/Timer";
import { Button } from "@/components/ui/Button";
import { useQuestions } from "@/lib/store";
import { Question } from "@/lib/questions";
import { cn, shuffleArray } from "@/lib/utils";

const TIME_OPTIONS = [
  { value: 10, label: "10s", description: "Rapide" },
  { value: 15, label: "15s", description: "Normal" },
  { value: 20, label: "20s", description: "Tranquille" },
  { value: 30, label: "30s", description: "Détendu" },
];

const TOTAL_QUESTIONS = 10;

type GameState = "intro" | "playing" | "finished";

export default function SoloPage() {
  const { questions: allQuestions } = useQuestions();

  const [gameState, setGameState] = useState<GameState>("intro");
  const [questionTime, setQuestionTime] = useState(15);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [timerKey, setTimerKey] = useState(0);

  const isProcessingRef = useRef(false);
  const currentQuestion = questions[currentQuestionIndex];

  const startGame = useCallback(() => {
    const shuffled = shuffleArray(allQuestions).slice(0, TOTAL_QUESTIONS);
    setQuestions(shuffled);
    setCurrentQuestionIndex(0);
    setScore(0);
    setStreak(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setGameState("playing");
    setTimerKey((k) => k + 1);
    isProcessingRef.current = false;
  }, [allQuestions]);

  const goToNextQuestion = useCallback(() => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedAnswer(null);
      setShowResult(false);
      setTimerKey((k) => k + 1);
      isProcessingRef.current = false;
    } else {
      setGameState("finished");
    }
  }, [currentQuestionIndex, questions.length]);

  const handleAnswer = useCallback(
    (answerIndex: number) => {
      if (isProcessingRef.current || selectedAnswer !== null) return;
      isProcessingRef.current = true;

      setSelectedAnswer(answerIndex);
      setShowResult(true);

      const isCorrect = answerIndex === currentQuestion.correctAnswer;
      if (isCorrect) {
        const points = 100 + streak * 10;
        setScore((prev) => prev + points);
        setStreak((prev) => prev + 1);
      } else {
        setStreak(0);
      }

      setTimeout(goToNextQuestion, 1200);
    },
    [selectedAnswer, currentQuestion, streak, goToNextQuestion]
  );

  const handleTimeUp = useCallback(() => {
    if (isProcessingRef.current || selectedAnswer !== null) return;
    isProcessingRef.current = true;

    setShowResult(true);
    setStreak(0);

    setTimeout(goToNextQuestion, 1200);
  }, [selectedAnswer, goToNextQuestion]);

  // Intro screen
  if (gameState === "intro") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-md w-full"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-dark-400 hover:text-white mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Retour
          </Link>

          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-primary-500/20 mb-6">
            <Trophy className="w-10 h-10 text-primary-400" />
          </div>

          <h1 className="text-3xl font-bold text-white mb-4">Mode Solo</h1>
          <p className="text-dark-400 mb-8">
            {TOTAL_QUESTIONS} questions avec {allQuestions.length} disponibles.
            <br />
            Enchaîne les bonnes réponses pour des bonus !
          </p>

          {/* Time selection */}
          <div className="glass rounded-2xl p-6 mb-6">
            <div className="flex items-center gap-2 mb-4">
              <Clock className="w-5 h-5 text-primary-400" />
              <span className="text-white font-medium">Temps par question</span>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {TIME_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  onClick={() => setQuestionTime(option.value)}
                  className={cn(
                    "p-3 rounded-xl transition-all",
                    questionTime === option.value
                      ? "bg-primary-500 text-white"
                      : "bg-dark-800 text-dark-400 hover:bg-dark-700 hover:text-white"
                  )}
                >
                  <div className="text-lg font-bold">{option.label}</div>
                  <div className="text-xs opacity-75">{option.description}</div>
                </button>
              ))}
            </div>
          </div>

          <Button onClick={startGame} variant="primary" size="lg" className="w-full">
            Commencer
          </Button>

          <Link href="/admin" className="block mt-4">
            <Button variant="ghost" size="sm" className="w-full">
              Gérer les questions
            </Button>
          </Link>
        </motion.div>
      </div>
    );
  }

  // Finished screen
  if (gameState === "finished") {
    const correctAnswers = Math.round(score / 100);
    const percentage = Math.round((correctAnswers / TOTAL_QUESTIONS) * 100);

    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4 py-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md w-full"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-gold-500 to-gold-600 mb-6 glow-gold"
          >
            <Trophy className="w-12 h-12 text-dark-900" />
          </motion.div>

          <h1 className="text-3xl font-bold text-white mb-2">Partie terminée !</h1>
          <p className="text-dark-400 mb-8">Voici ton score final</p>

          <div className="glass rounded-2xl p-8 mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.4 }}
              className="text-6xl font-bold text-gradient mb-2"
            >
              {score}
            </motion.div>
            <div className="text-dark-400">points</div>

            <div className="mt-6 pt-6 border-t border-dark-700">
              <div className="flex justify-center gap-8">
                <div>
                  <div className="text-2xl font-bold text-white">{percentage}%</div>
                  <div className="text-dark-500 text-sm">Précision</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary-400">
                    {correctAnswers}/{TOTAL_QUESTIONS}
                  </div>
                  <div className="text-dark-500 text-sm">Bonnes réponses</div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <Button onClick={startGame} variant="primary" size="lg" className="w-full">
              Rejouer
            </Button>
            <Link href="/" className="block">
              <Button variant="ghost" size="lg" className="w-full">
                Retour à l'accueil
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  // Playing screen
  return (
    <div className="min-h-screen flex flex-col px-4 py-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <Link href="/" className="p-2 rounded-xl glass hover:bg-white/10 transition-colors">
          <ArrowLeft className="w-5 h-5 text-dark-400" />
        </Link>

        <div className="text-center">
          <div className="text-sm text-dark-400">Score</div>
          <motion.div
            key={score}
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            className="text-2xl font-bold text-primary-400"
          >
            {score}
          </motion.div>
        </div>

        <Timer
          key={timerKey}
          duration={questionTime}
          onTimeUp={handleTimeUp}
          isRunning={!showResult}
        />
      </div>

      {/* Streak indicator */}
      <AnimatePresence>
        {streak > 1 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-center mb-4"
          >
            <span className="px-3 py-1 rounded-full bg-gold-500/20 text-gold-400 text-sm font-medium">
              {streak} à la suite ! +{streak * 10} bonus
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Question */}
      <div className="flex-1 flex items-center">
        <AnimatePresence mode="wait">
          {currentQuestion && (
            <QuestionCard
              key={`${currentQuestion.id}-${currentQuestionIndex}`}
              question={currentQuestion}
              selectedAnswer={selectedAnswer}
              correctAnswer={showResult ? currentQuestion.correctAnswer : null}
              onAnswer={handleAnswer}
              disabled={showResult || isProcessingRef.current}
              questionNumber={currentQuestionIndex + 1}
              totalQuestions={TOTAL_QUESTIONS}
            />
          )}
        </AnimatePresence>
      </div>

      {/* Progress bar */}
      <div className="mt-8">
        <div className="h-2 bg-dark-800 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-primary-600 to-primary-400"
            initial={{ width: 0 }}
            animate={{
              width: `${((currentQuestionIndex + 1) / TOTAL_QUESTIONS) * 100}%`,
            }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>
    </div>
  );
}
