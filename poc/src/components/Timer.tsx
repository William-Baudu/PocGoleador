"use client";

import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface TimerProps {
  duration: number;
  onTimeUp?: () => void;
  isRunning: boolean;
  onTick?: (remaining: number) => void;
  timeLeft?: number; // Optional external time control
}

export function Timer({ duration, onTimeUp, isRunning, onTick, timeLeft: externalTimeLeft }: TimerProps) {
  const [internalTimeLeft, setInternalTimeLeft] = useState(duration);
  const onTimeUpRef = useRef(onTimeUp);
  const onTickRef = useRef(onTick);

  // Use external time if provided, otherwise use internal
  const timeLeft = externalTimeLeft !== undefined ? externalTimeLeft : internalTimeLeft;
  const progress = (timeLeft / duration) * 100;

  // Keep refs updated
  useEffect(() => {
    onTimeUpRef.current = onTimeUp;
    onTickRef.current = onTick;
  });

  useEffect(() => {
    if (externalTimeLeft === undefined) {
      setInternalTimeLeft(duration);
    }
  }, [duration, externalTimeLeft]);

  useEffect(() => {
    // Don't run internal timer if external time is provided
    if (externalTimeLeft !== undefined) return;
    if (!isRunning) return;

    const interval = setInterval(() => {
      setInternalTimeLeft((prev) => {
        const next = prev - 1;
        onTickRef.current?.(next);
        if (next <= 0) {
          clearInterval(interval);
          onTimeUpRef.current?.();
          return 0;
        }
        return next;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, externalTimeLeft]);

  const getColor = () => {
    if (timeLeft <= 3) return "text-red-500";
    if (timeLeft <= 5) return "text-gold-500";
    return "text-primary-400";
  };

  const getProgressColor = () => {
    if (timeLeft <= 3) return "from-red-600 to-red-500";
    if (timeLeft <= 5) return "from-gold-600 to-gold-500";
    return "from-primary-600 to-primary-500";
  };

  return (
    <div className="flex flex-col items-center gap-2">
      {/* Circular timer */}
      <div className="relative w-20 h-20">
        <svg className="w-20 h-20 -rotate-90" viewBox="0 0 100 100">
          {/* Background circle */}
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            className="text-dark-800"
          />
          {/* Progress circle */}
          <motion.circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="url(#timerGradient)"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={283}
            initial={{ strokeDashoffset: 0 }}
            animate={{ strokeDashoffset: 283 - (283 * progress) / 100 }}
            transition={{ duration: 0.3 }}
          />
          <defs>
            <linearGradient id="timerGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" className={cn("stop-color-current", getProgressColor().split(" ")[0].replace("from-", "text-"))} stopColor={timeLeft <= 3 ? "#dc2626" : timeLeft <= 5 ? "#d97706" : "#059669"} />
              <stop offset="100%" className={cn("stop-color-current", getProgressColor().split(" ")[1].replace("to-", "text-"))} stopColor={timeLeft <= 3 ? "#ef4444" : timeLeft <= 5 ? "#f59e0b" : "#10b981"} />
            </linearGradient>
          </defs>
        </svg>
        {/* Time display */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.span
            key={timeLeft}
            initial={{ scale: 1.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className={cn("text-2xl font-bold", getColor())}
          >
            {timeLeft}
          </motion.span>
        </div>
      </div>

      {/* Pulse effect when low */}
      {timeLeft <= 5 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1, repeat: Infinity }}
          className="text-sm text-gold-500 font-medium"
        >
          Dépêche-toi !
        </motion.div>
      )}
    </div>
  );
}
