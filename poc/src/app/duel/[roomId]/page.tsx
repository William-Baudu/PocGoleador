"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Trophy, Crown } from "lucide-react";
import Link from "next/link";
import { QuestionCard } from "@/components/QuestionCard";
import { Timer } from "@/components/Timer";
import { WaitingRoom } from "@/components/WaitingRoom";
import { Button } from "@/components/ui/Button";
import { useRealtimeDuel } from "@/hooks/useRealtimeDuel";
import { cn } from "@/lib/utils";

const QUESTION_TIME = 15;

export default function DuelGamePage() {
  const params = useParams();
  const router = useRouter();
  const roomCode = params.roomId as string;

  const [playerInfo, setPlayerInfo] = useState<{ name: string; isHost: boolean } | null>(null);
  const [answerStartTime, setAnswerStartTime] = useState<number>(0);

  useEffect(() => {
    const stored = sessionStorage.getItem("goleador_player");
    if (stored) {
      setPlayerInfo(JSON.parse(stored));
    } else {
      router.push("/duel");
    }
  }, [router]);

  const { state, playerId, timeLeft, startGame, submitAnswer, isHost } = useRealtimeDuel(
    roomCode,
    playerInfo
  );

  useEffect(() => {
    if (state.phase === "playing") {
      setAnswerStartTime(Date.now());
    }
  }, [state.phase, state.currentQuestion]);

  const handleAnswer = useCallback(
    (answerIndex: number) => {
      const responseTime = (Date.now() - answerStartTime) / 1000;
      submitAnswer(answerIndex, responseTime);
    },
    [answerStartTime, submitAnswer]
  );

  const currentPlayer = state.players.find((p) => p.id === playerId);
  const opponent = state.players.find((p) => p.id !== playerId);
  const currentQuestion = state.questions[state.currentQuestion];
  const hasAnswered = currentPlayer?.currentAnswer !== null;

  // Waiting room
  if (state.phase === "waiting") {
    return (
      <WaitingRoom
        roomCode={roomCode}
        players={state.players.map((p) => ({ id: p.id, name: p.name }))}
        isHost={isHost}
        onStart={startGame}
        minPlayers={2}
      />
    );
  }

  // Countdown
  if (state.phase === "countdown") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          key={state.countdown}
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 1.5, opacity: 0 }}
          className="text-center"
        >
          <div className="text-8xl font-bold text-gradient">{state.countdown}</div>
          <div className="text-dark-400 mt-4">Prépare-toi !</div>
        </motion.div>
      </div>
    );
  }

  // Game finished
  if (state.phase === "finished") {
    const sortedPlayers = [...state.players].sort((a, b) => b.score - a.score);
    const winner = sortedPlayers[0];
    const isWinner = winner?.id === playerId;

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
            className={cn(
              "inline-flex items-center justify-center w-24 h-24 rounded-full mb-6",
              isWinner
                ? "bg-gradient-to-br from-gold-500 to-gold-600 glow-gold"
                : "bg-gradient-to-br from-dark-600 to-dark-700"
            )}
          >
            {isWinner ? (
              <Crown className="w-12 h-12 text-dark-900" />
            ) : (
              <Trophy className="w-12 h-12 text-dark-400" />
            )}
          </motion.div>

          <h1 className="text-3xl font-bold text-white mb-2">
            {isWinner ? "Victoire !" : "Défaite..."}
          </h1>
          <p className="text-dark-400 mb-8">
            {isWinner ? "Tu as battu ton adversaire !" : "Ton adversaire l'a emporté"}
          </p>

          {/* Scores */}
          <div className="glass rounded-2xl p-6 mb-8">
            <div className="flex items-center justify-around">
              {sortedPlayers.map((player, index) => (
                <div key={player.id} className="text-center">
                  <div className="relative inline-block mb-2">
                    <div
                      className={cn(
                        "w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold",
                        index === 0
                          ? "bg-gradient-to-br from-gold-500 to-gold-600 text-dark-900"
                          : "bg-dark-700 text-white"
                      )}
                    >
                      {player.name.charAt(0).toUpperCase()}
                    </div>
                    {index === 0 && (
                      <Crown className="absolute -top-3 -right-3 w-6 h-6 text-gold-400" />
                    )}
                  </div>
                  <div className="text-white font-medium">{player.name}</div>
                  <div
                    className={cn(
                      "text-2xl font-bold",
                      index === 0 ? "text-gold-400" : "text-dark-400"
                    )}
                  >
                    {player.score}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <Button
              onClick={() => {
                sessionStorage.removeItem("goleador_player");
                router.push("/duel");
              }}
              variant="primary"
              size="lg"
              className="w-full"
            >
              Nouvelle partie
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

  // Playing
  return (
    <div className="min-h-screen flex flex-col px-4 py-6">
      {/* Header with scores */}
      <div className="flex items-center justify-between mb-6">
        {/* Current player */}
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white font-bold">
            {currentPlayer?.name?.charAt(0).toUpperCase() || "?"}
          </div>
          <div>
            <div className="text-sm text-dark-400">Toi</div>
            <motion.div
              key={currentPlayer?.score}
              initial={{ scale: 1.2 }}
              animate={{ scale: 1 }}
              className="text-xl font-bold text-primary-400"
            >
              {currentPlayer?.score || 0}
            </motion.div>
          </div>
        </div>

        {/* Timer */}
        <div className="relative">
          <Timer
            duration={QUESTION_TIME}
            isRunning={!state.showResult && !hasAnswered}
            timeLeft={timeLeft}
          />
          <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-dark-500 font-bold text-lg">
            VS
          </div>
        </div>

        {/* Opponent */}
        <div className="flex items-center gap-3 flex-row-reverse">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold-500 to-gold-700 flex items-center justify-center text-dark-900 font-bold">
            {opponent?.name?.charAt(0).toUpperCase() || "?"}
          </div>
          <div className="text-right">
            <div className="text-sm text-dark-400">{opponent?.name || "Adversaire"}</div>
            <motion.div
              key={opponent?.score}
              initial={{ scale: 1.2 }}
              animate={{ scale: 1 }}
              className="text-xl font-bold text-gold-400"
            >
              {opponent?.score || 0}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Answer status indicators */}
      <div className="flex justify-center gap-8 mb-6">
        <div className="flex items-center gap-2">
          <div
            className={cn(
              "w-3 h-3 rounded-full transition-colors",
              hasAnswered ? "bg-primary-500" : "bg-dark-700 animate-pulse"
            )}
          />
          <span className="text-sm text-dark-400">
            {hasAnswered ? "Répondu" : "En attente..."}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <div
            className={cn(
              "w-3 h-3 rounded-full transition-colors",
              opponent?.currentAnswer !== null ? "bg-gold-500" : "bg-dark-700 animate-pulse"
            )}
          />
          <span className="text-sm text-dark-400">
            {opponent?.currentAnswer !== null ? "A répondu" : "En attente..."}
          </span>
        </div>
      </div>

      {/* Question */}
      <div className="flex-1 flex items-center">
        <AnimatePresence mode="wait">
          {currentQuestion && (
            <QuestionCard
              key={currentQuestion.id}
              question={currentQuestion}
              selectedAnswer={currentPlayer?.currentAnswer ?? null}
              correctAnswer={state.showResult ? currentQuestion.correctAnswer : null}
              onAnswer={handleAnswer}
              disabled={hasAnswered || state.showResult}
              questionNumber={state.currentQuestion + 1}
              totalQuestions={state.questions.length}
            />
          )}
        </AnimatePresence>
      </div>

      {/* Progress bar */}
      <div className="mt-8">
        <div className="h-2 bg-dark-800 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-primary-600 to-gold-500"
            initial={{ width: 0 }}
            animate={{
              width: `${((state.currentQuestion + 1) / state.questions.length) * 100}%`,
            }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>
    </div>
  );
}
