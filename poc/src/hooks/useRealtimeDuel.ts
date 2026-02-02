"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { getRandomQuestions, Question } from "@/lib/questions";
import { RealtimeChannel } from "@supabase/supabase-js";

export type Player = {
  id: string;
  name: string;
  score: number;
  currentAnswer: number | null;
  answerTime: number | null;
  isReady: boolean;
};

export type GamePhase = "waiting" | "countdown" | "playing" | "result" | "finished";

export type DuelState = {
  phase: GamePhase;
  players: Player[];
  currentQuestion: number;
  questions: Question[];
  countdown: number;
  showResult: boolean;
};

const QUESTION_TIME = 15;
const TOTAL_QUESTIONS = 10;

export function useRealtimeDuel(roomCode: string, playerInfo: { name: string; isHost: boolean } | null) {
  const [state, setState] = useState<DuelState>({
    phase: "waiting",
    players: [],
    currentQuestion: 0,
    questions: [],
    countdown: 3,
    showResult: false,
  });
  const [playerId] = useState(() => crypto.randomUUID());
  const [error, setError] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIME);
  const channelRef = useRef<RealtimeChannel | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const showingResultRef = useRef(false);

  const broadcastState = useCallback((updates: Partial<DuelState>) => {
    if (channelRef.current) {
      channelRef.current.send({
        type: "broadcast",
        event: "game_state",
        payload: updates,
      });
    }
  }, []);

  const submitAnswer = useCallback((answerIndex: number, responseTime: number) => {
    if (channelRef.current) {
      channelRef.current.send({
        type: "broadcast",
        event: "player_answer",
        payload: {
          playerId,
          answerIndex,
          responseTime,
        },
      });
    }

    setState((prev) => ({
      ...prev,
      players: prev.players.map((p) =>
        p.id === playerId
          ? { ...p, currentAnswer: answerIndex, answerTime: responseTime }
          : p
      ),
    }));
  }, [playerId]);

  const startGame = useCallback(() => {
    const questions = getRandomQuestions(TOTAL_QUESTIONS);

    setState((prev) => ({
      ...prev,
      phase: "countdown",
      questions,
      countdown: 3,
    }));

    broadcastState({
      phase: "countdown",
      questions,
      countdown: 3,
    });

    let count = 3;
    const countdownInterval = setInterval(() => {
      count--;
      if (count <= 0) {
        clearInterval(countdownInterval);
        setState((prev) => ({
          ...prev,
          phase: "playing",
          currentQuestion: 0,
        }));
        broadcastState({ phase: "playing", currentQuestion: 0 });
        setTimeLeft(QUESTION_TIME);
      } else {
        setState((prev) => ({ ...prev, countdown: count }));
        broadcastState({ countdown: count });
      }
    }, 1000);
  }, [broadcastState]);

  const nextQuestion = useCallback(() => {
    setState((prev) => {
      const currentQ = prev.questions[prev.currentQuestion];
      const updatedPlayers = prev.players.map((p) => {
        if (p.currentAnswer === currentQ.correctAnswer) {
          const bonus = p.answerTime ? Math.max(0, Math.floor((QUESTION_TIME - p.answerTime) * 5)) : 0;
          return { ...p, score: p.score + 100 + bonus, currentAnswer: null, answerTime: null };
        }
        return { ...p, currentAnswer: null, answerTime: null };
      });

      if (prev.currentQuestion >= TOTAL_QUESTIONS - 1) {
        return { ...prev, phase: "finished", players: updatedPlayers, showResult: false };
      }

      return {
        ...prev,
        currentQuestion: prev.currentQuestion + 1,
        players: updatedPlayers,
        showResult: false,
      };
    });

    setTimeLeft(QUESTION_TIME);
  }, []);

  const showResults = useCallback(() => {
    if (showingResultRef.current) return;
    showingResultRef.current = true;

    setState((prev) => ({ ...prev, showResult: true }));
    broadcastState({ showResult: true });

    setTimeout(() => {
      showingResultRef.current = false;
      nextQuestion();
    }, 2000);
  }, [broadcastState, nextQuestion]);

  // Store showResults in a ref to avoid dependency issues
  const showResultsRef = useRef(showResults);
  useEffect(() => {
    showResultsRef.current = showResults;
  });

  // Timer effect
  useEffect(() => {
    if (state.phase !== "playing" || state.showResult) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          showResultsRef.current();
          return QUESTION_TIME;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [state.phase, state.showResult, state.currentQuestion]);

  // Store playerInfo in refs to avoid dependency issues
  const playerNameRef = useRef(playerInfo?.name);
  const isHostRef = useRef(playerInfo?.isHost ?? false);

  useEffect(() => {
    playerNameRef.current = playerInfo?.name;
    isHostRef.current = playerInfo?.isHost ?? false;
  }, [playerInfo?.name, playerInfo?.isHost]);

  // Supabase realtime - only depends on primitive values
  useEffect(() => {
    const playerName = playerInfo?.name;
    const isHost = playerInfo?.isHost;

    if (!playerName) return;
    if (!supabase) {
      setError("Mode duel non disponible (Supabase non configuré)");
      return;
    }

    const channel = supabase.channel(`duel:${roomCode}`, {
      config: {
        presence: { key: playerId },
      },
    });

    channelRef.current = channel;

    channel
      .on("presence", { event: "sync" }, () => {
        const presenceState = channel.presenceState();
        const players: Player[] = Object.entries(presenceState).map(([id, data]: [string, any]) => ({
          id,
          name: data[0]?.name || "Joueur",
          score: data[0]?.score || 0,
          currentAnswer: data[0]?.currentAnswer ?? null,
          answerTime: data[0]?.answerTime ?? null,
          isReady: true,
        }));

        setState((prev) => ({ ...prev, players }));
      })
      .on("presence", { event: "join" }, ({ key, newPresences }) => {
        console.log("Player joined:", key);
      })
      .on("presence", { event: "leave" }, ({ key }) => {
        console.log("Player left:", key);
      })
      .on("broadcast", { event: "game_state" }, ({ payload }) => {
        setState((prev) => ({ ...prev, ...payload }));
        if (payload.phase === "playing" && payload.currentQuestion !== undefined) {
          setTimeLeft(QUESTION_TIME);
        }
      })
      .on("broadcast", { event: "player_answer" }, ({ payload }) => {
        setState((prev) => {
          const updatedPlayers = prev.players.map((p) =>
            p.id === payload.playerId
              ? { ...p, currentAnswer: payload.answerIndex, answerTime: payload.responseTime }
              : p
          );

          // Check if all players answered
          const allAnswered = updatedPlayers.every((p) => p.currentAnswer !== null);
          if (allAnswered && !prev.showResult && isHostRef.current) {
            // Use setTimeout to avoid calling during render
            setTimeout(() => showResultsRef.current(), 0);
          }

          return { ...prev, players: updatedPlayers };
        });
      })
      .subscribe(async (status) => {
        if (status === "SUBSCRIBED") {
          await channel.track({
            name: playerName,
            score: 0,
            currentAnswer: null,
            answerTime: null,
            isHost: isHost,
          });
        }
      });

    return () => {
      channel.unsubscribe();
    };
  }, [roomCode, playerId, playerInfo?.name, playerInfo?.isHost]);

  return {
    state,
    playerId,
    timeLeft,
    error,
    startGame,
    submitAnswer,
    isHost: playerInfo?.isHost ?? false,
  };
}
