"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Trophy, Zap, Swords, Settings } from "lucide-react";
import { useQuestions } from "@/lib/store";

export default function Home() {
  const { counts } = useQuestions();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-8">
      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="text-center mb-12"
      >
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 mb-6 glow-primary">
          <Trophy className="w-10 h-10 text-white" />
        </div>
        <h1 className="text-5xl md:text-7xl font-bold mb-4">
          <span className="text-gradient">Goleador</span>
        </h1>
        <p className="text-dark-400 text-lg md:text-xl max-w-md mx-auto">
          Le quiz football ultime. Teste tes connaissances et affronte tes amis !
        </p>
      </motion.div>

      {/* Mode selection */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="w-full max-w-md space-y-4"
      >
        {/* Solo Mode */}
        <Link href="/solo" className="block group">
          <div className="glass rounded-2xl p-6 transition-all duration-150 hover:bg-white/10 hover:border-primary-500/50 active:scale-[0.98]">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-primary-500/20 flex items-center justify-center group-hover:bg-primary-500/30 transition-colors">
                <Zap className="w-7 h-7 text-primary-400" />
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-semibold text-white mb-1">Mode Solo</h2>
                <p className="text-dark-400 text-sm">10 questions pour tester tes connaissances</p>
              </div>
              <div className="text-dark-500 group-hover:text-primary-400 transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </div>
        </Link>

        {/* Duel Mode */}
        <Link href="/duel" className="block group">
          <div className="glass rounded-2xl p-6 transition-all duration-150 hover:bg-white/10 hover:border-gold-500/50 active:scale-[0.98]">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-gold-500/20 flex items-center justify-center group-hover:bg-gold-500/30 transition-colors">
                <Swords className="w-7 h-7 text-gold-400" />
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-semibold text-white mb-1">Mode Duel</h2>
                <p className="text-dark-400 text-sm">Affronte un ami en temps réel</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-1 rounded-full bg-gold-500/20 text-gold-400 text-xs font-medium">
                  LIVE
                </span>
                <svg className="w-6 h-6 text-dark-500 group-hover:text-gold-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </div>
        </Link>

        {/* Admin link */}
        <Link href="/admin" className="block group">
          <div className="glass rounded-2xl p-4 transition-all duration-150 hover:bg-white/10 active:scale-[0.98]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-dark-700 flex items-center justify-center group-hover:bg-dark-600 transition-colors">
                <Settings className="w-5 h-5 text-dark-400" />
              </div>
              <div className="flex-1">
                <h2 className="text-base font-medium text-dark-300 group-hover:text-white transition-colors">
                  Administration
                </h2>
              </div>
              <svg className="w-5 h-5 text-dark-600 group-hover:text-dark-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </Link>
      </motion.div>

      {/* Stats preview */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="mt-12 flex items-center gap-8 text-center"
      >
        <div>
          <div className="text-2xl font-bold text-white">{counts.total}</div>
          <div className="text-dark-500 text-sm">Questions</div>
        </div>
        <div className="w-px h-8 bg-dark-700" />
        <div>
          <div className="text-2xl font-bold text-white">10-30s</div>
          <div className="text-dark-500 text-sm">Par question</div>
        </div>
        <div className="w-px h-8 bg-dark-700" />
        <div>
          <div className="text-2xl font-bold text-primary-400">1v1</div>
          <div className="text-dark-500 text-sm">Temps réel</div>
        </div>
      </motion.div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.3 }}
        className="absolute bottom-8 text-center"
      >
        <p className="text-dark-600 text-sm">
          POC Goleador - Quiz Football Multijoueur
        </p>
      </motion.div>
    </div>
  );
}
