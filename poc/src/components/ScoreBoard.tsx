"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface Player {
  id: string;
  name: string;
  score: number;
  isCurrentUser?: boolean;
}

interface ScoreBoardProps {
  players: Player[];
  variant?: "compact" | "full";
}

export function ScoreBoard({ players, variant = "compact" }: ScoreBoardProps) {
  const sortedPlayers = [...players].sort((a, b) => b.score - a.score);

  if (variant === "compact") {
    return (
      <div className="flex items-center justify-center gap-8">
        {players.map((player, index) => (
          <motion.div
            key={player.id}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn(
              "text-center",
              player.isCurrentUser && "order-first"
            )}
          >
            <div className="text-sm text-dark-400 mb-1">{player.name}</div>
            <motion.div
              key={player.score}
              initial={{ scale: 1.2 }}
              animate={{ scale: 1 }}
              className={cn(
                "text-3xl font-bold",
                player.isCurrentUser ? "text-primary-400" : "text-gold-400"
              )}
            >
              {player.score}
            </motion.div>
          </motion.div>
        ))}
        {players.length === 2 && (
          <div className="absolute left-1/2 -translate-x-1/2 text-2xl font-bold text-dark-600">
            VS
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="glass rounded-2xl p-6">
      <h3 className="text-lg font-semibold text-white mb-4">Classement</h3>
      <div className="space-y-3">
        {sortedPlayers.map((player, index) => (
          <motion.div
            key={player.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className={cn(
              "flex items-center gap-4 p-3 rounded-xl",
              player.isCurrentUser ? "bg-primary-500/20" : "bg-white/5"
            )}
          >
            {/* Rank */}
            <div
              className={cn(
                "w-8 h-8 rounded-lg flex items-center justify-center font-bold",
                index === 0 && "bg-gold-500 text-dark-900",
                index === 1 && "bg-dark-400 text-dark-900",
                index === 2 && "bg-orange-600 text-white",
                index > 2 && "bg-dark-700 text-dark-300"
              )}
            >
              {index + 1}
            </div>

            {/* Name */}
            <div className="flex-1">
              <span
                className={cn(
                  "font-medium",
                  player.isCurrentUser ? "text-primary-400" : "text-white"
                )}
              >
                {player.name}
                {player.isCurrentUser && " (Toi)"}
              </span>
            </div>

            {/* Score */}
            <div
              className={cn(
                "text-xl font-bold",
                player.isCurrentUser ? "text-primary-400" : "text-white"
              )}
            >
              {player.score}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
