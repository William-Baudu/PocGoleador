"use client";

import { motion } from "framer-motion";
import { Copy, Check, Users } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/Button";

interface WaitingRoomProps {
  roomCode: string;
  players: { id: string; name: string }[];
  isHost: boolean;
  onStart?: () => void;
  minPlayers?: number;
}

export function WaitingRoom({
  roomCode,
  players,
  isHost,
  onStart,
  minPlayers = 2,
}: WaitingRoomProps) {
  const [copied, setCopied] = useState(false);

  const copyLink = () => {
    const url = `${window.location.origin}/duel/${roomCode}`;
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const canStart = players.length >= minPlayers;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gold-500/20 mb-4">
            <Users className="w-8 h-8 text-gold-400" />
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">Salle d'attente</h1>
          <p className="text-dark-400">
            {isHost
              ? "Partage ce code avec ton adversaire"
              : "En attente du lancement..."}
          </p>
        </div>

        {/* Room code */}
        <div className="glass rounded-2xl p-6 mb-6">
          <div className="text-center mb-4">
            <div className="text-sm text-dark-400 mb-2">Code de la partie</div>
            <div className="text-4xl font-mono font-bold text-primary-400 tracking-wider">
              {roomCode}
            </div>
          </div>

          <Button
            onClick={copyLink}
            variant="secondary"
            className="w-full"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 mr-2" />
                Lien copié !
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 mr-2" />
                Copier le lien d'invitation
              </>
            )}
          </Button>
        </div>

        {/* Players list */}
        <div className="glass rounded-2xl p-6 mb-6">
          <div className="text-sm text-dark-400 mb-4">
            Joueurs ({players.length}/{minPlayers} minimum)
          </div>
          <div className="space-y-3">
            {players.map((player, index) => (
              <motion.div
                key={player.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-3 p-3 rounded-xl bg-white/5"
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white font-bold">
                  {player.name.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1">
                  <span className="text-white font-medium">{player.name}</span>
                  {index === 0 && (
                    <span className="ml-2 px-2 py-0.5 rounded text-xs bg-gold-500/20 text-gold-400">
                      Hôte
                    </span>
                  )}
                </div>
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="w-3 h-3 rounded-full bg-primary-500"
                />
              </motion.div>
            ))}

            {/* Waiting for players */}
            {players.length < minPlayers && (
              <div className="flex items-center gap-3 p-3 rounded-xl border-2 border-dashed border-dark-700">
                <div className="w-10 h-10 rounded-full bg-dark-800 flex items-center justify-center">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  >
                    <svg className="w-5 h-5 text-dark-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                  </motion.div>
                </div>
                <span className="text-dark-500">En attente d'un joueur...</span>
              </div>
            )}
          </div>
        </div>

        {/* Start button (host only) */}
        {isHost && (
          <Button
            onClick={onStart}
            disabled={!canStart}
            variant="gold"
            size="lg"
            className="w-full"
          >
            {canStart ? "Lancer la partie" : `En attente (${players.length}/${minPlayers})`}
          </Button>
        )}
      </motion.div>
    </div>
  );
}
