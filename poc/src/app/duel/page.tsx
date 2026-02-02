"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { ArrowLeft, Swords, Users, Play, AlertTriangle } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { generateRoomCode } from "@/lib/utils";
import { isSupabaseConfigured } from "@/lib/supabase";

export default function DuelLobbyPage() {
  const router = useRouter();
  const [playerName, setPlayerName] = useState("");
  const [joinCode, setJoinCode] = useState("");
  const [mode, setMode] = useState<"create" | "join" | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleCreate = async () => {
    if (!playerName.trim()) {
      setError("Entre ton pseudo");
      return;
    }

    setIsLoading(true);
    const roomCode = generateRoomCode();

    // Store player info in sessionStorage
    sessionStorage.setItem("goleador_player", JSON.stringify({
      name: playerName,
      isHost: true,
    }));

    router.push(`/duel/${roomCode}`);
  };

  const handleJoin = async () => {
    if (!playerName.trim()) {
      setError("Entre ton pseudo");
      return;
    }
    if (!joinCode.trim() || joinCode.length !== 6) {
      setError("Code invalide (6 caractères)");
      return;
    }

    setIsLoading(true);

    // Store player info
    sessionStorage.setItem("goleador_player", JSON.stringify({
      name: playerName,
      isHost: false,
    }));

    router.push(`/duel/${joinCode.toUpperCase()}`);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-dark-400 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Retour
        </Link>

        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gold-500/20 mb-4">
            <Swords className="w-8 h-8 text-gold-400" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Mode Duel</h1>
          <p className="text-dark-400">Affronte un ami en temps réel</p>
        </div>

        {/* Warning if Supabase not configured */}
        {!isSupabaseConfigured && (
          <div className="glass rounded-2xl p-4 mb-6 border border-gold-500/50 bg-gold-500/10">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-gold-400 font-medium text-sm">Mode Duel non disponible</p>
                <p className="text-dark-400 text-sm mt-1">
                  Le temps réel nécessite Supabase. Essaie le mode Solo !
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Player name input */}
        <div className="glass rounded-2xl p-6 mb-6">
          <label className="block text-sm text-dark-400 mb-2">Ton pseudo</label>
          <input
            type="text"
            value={playerName}
            onChange={(e) => {
              setPlayerName(e.target.value);
              setError("");
            }}
            placeholder="Entre ton pseudo..."
            maxLength={15}
            className="w-full px-4 py-3 rounded-xl bg-dark-800 border border-dark-700 text-white placeholder-dark-500 focus:outline-none focus:border-primary-500 transition-colors"
          />
        </div>

        {/* Mode selection */}
        {!mode ? (
          <div className="space-y-4">
            <Button
              onClick={() => setMode("create")}
              variant="gold"
              size="lg"
              className="w-full"
              disabled={!isSupabaseConfigured}
            >
              <Play className="w-5 h-5 mr-2" />
              Créer une partie
            </Button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-dark-700" />
              </div>
              <div className="relative flex justify-center">
                <span className="px-4 bg-dark-950 text-dark-500 text-sm">ou</span>
              </div>
            </div>

            <Button
              onClick={() => setMode("join")}
              variant="secondary"
              size="lg"
              className="w-full"
              disabled={!isSupabaseConfigured}
            >
              <Users className="w-5 h-5 mr-2" />
              Rejoindre une partie
            </Button>
          </div>
        ) : mode === "create" ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            {error && (
              <div className="p-3 rounded-xl bg-red-500/20 border border-red-500/50 text-red-400 text-sm">
                {error}
              </div>
            )}

            <Button
              onClick={handleCreate}
              isLoading={isLoading}
              variant="gold"
              size="lg"
              className="w-full"
            >
              Créer la partie
            </Button>

            <Button
              onClick={() => setMode(null)}
              variant="ghost"
              className="w-full"
            >
              Retour
            </Button>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <div className="glass rounded-2xl p-6">
              <label className="block text-sm text-dark-400 mb-2">Code de la partie</label>
              <input
                type="text"
                value={joinCode}
                onChange={(e) => {
                  setJoinCode(e.target.value.toUpperCase());
                  setError("");
                }}
                placeholder="XXXXXX"
                maxLength={6}
                className="w-full px-4 py-3 rounded-xl bg-dark-800 border border-dark-700 text-white placeholder-dark-500 focus:outline-none focus:border-primary-500 transition-colors text-center text-2xl font-mono tracking-wider"
              />
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-red-500/20 border border-red-500/50 text-red-400 text-sm">
                {error}
              </div>
            )}

            <Button
              onClick={handleJoin}
              isLoading={isLoading}
              variant="primary"
              size="lg"
              className="w-full"
            >
              Rejoindre
            </Button>

            <Button
              onClick={() => setMode(null)}
              variant="ghost"
              className="w-full"
            >
              Retour
            </Button>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
