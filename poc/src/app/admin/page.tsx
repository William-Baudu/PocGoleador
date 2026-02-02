"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Plus, Trash2, Settings, Check, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useQuestions } from "@/lib/store";
import { cn } from "@/lib/utils";

const THEMES = [
  "Coupe du Monde",
  "Ligue des Champions",
  "France",
  "Transferts",
  "Records",
  "Histoire",
  "Règles",
  "Distinctions",
];

export default function AdminPage() {
  const { questions, customQuestions, counts, addQuestion, removeQuestion, clearCustom } = useQuestions();

  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({
    question: "",
    answers: ["", "", "", ""],
    correctAnswer: 0,
    theme: THEMES[0],
    difficulty: 1 as 1 | 2 | 3,
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Validation
    if (!formData.question.trim()) {
      setError("La question est requise");
      return;
    }

    const filledAnswers = formData.answers.filter((a) => a.trim());
    if (filledAnswers.length < 2) {
      setError("Au moins 2 réponses sont requises");
      return;
    }

    if (!formData.answers[formData.correctAnswer]?.trim()) {
      setError("La bonne réponse doit être remplie");
      return;
    }

    // Ajouter la question
    addQuestion({
      question: formData.question.trim(),
      answers: formData.answers.map((a) => a.trim() || "—"),
      correctAnswer: formData.correctAnswer,
      theme: formData.theme,
      difficulty: formData.difficulty,
    });

    // Reset form
    setFormData({
      question: "",
      answers: ["", "", "", ""],
      correctAnswer: 0,
      theme: THEMES[0],
      difficulty: 1,
    });

    setSuccess(true);
    setTimeout(() => setSuccess(false), 2000);
  };

  return (
    <div className="min-h-screen px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-dark-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Retour
          </Link>

          <div className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-primary-400" />
            <span className="text-white font-semibold">Administration</span>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="glass rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-white">{counts.total}</div>
            <div className="text-dark-400 text-sm">Total</div>
          </div>
          <div className="glass rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-primary-400">{counts.default}</div>
            <div className="text-dark-400 text-sm">Par défaut</div>
          </div>
          <div className="glass rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-gold-400">{counts.custom}</div>
            <div className="text-dark-400 text-sm">Ajoutées</div>
          </div>
        </div>

        {/* Add question form */}
        <div className="glass rounded-2xl p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-white">Ajouter une question</h2>
            {!isAdding && (
              <Button onClick={() => setIsAdding(true)} variant="primary" size="sm">
                <Plus className="w-4 h-4 mr-2" />
                Nouvelle
              </Button>
            )}
          </div>

          <AnimatePresence>
            {isAdding && (
              <motion.form
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                onSubmit={handleSubmit}
                className="space-y-4"
              >
                {/* Question */}
                <div>
                  <label className="block text-sm text-dark-400 mb-2">Question</label>
                  <textarea
                    value={formData.question}
                    onChange={(e) => setFormData({ ...formData, question: e.target.value })}
                    placeholder="Qui a remporté la Coupe du Monde 2022 ?"
                    rows={2}
                    className="w-full px-4 py-3 rounded-xl bg-dark-800 border border-dark-700 text-white placeholder-dark-500 focus:outline-none focus:border-primary-500 transition-colors resize-none"
                  />
                </div>

                {/* Answers */}
                <div>
                  <label className="block text-sm text-dark-400 mb-2">
                    Réponses (coche la bonne)
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {formData.answers.map((answer, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setFormData({ ...formData, correctAnswer: index })}
                          className={cn(
                            "w-10 h-10 rounded-lg flex items-center justify-center font-bold transition-all shrink-0",
                            formData.correctAnswer === index
                              ? "bg-primary-500 text-white"
                              : "bg-dark-700 text-dark-400 hover:bg-dark-600"
                          )}
                        >
                          {formData.correctAnswer === index ? (
                            <Check className="w-5 h-5" />
                          ) : (
                            String.fromCharCode(65 + index)
                          )}
                        </button>
                        <input
                          type="text"
                          value={answer}
                          onChange={(e) => {
                            const newAnswers = [...formData.answers];
                            newAnswers[index] = e.target.value;
                            setFormData({ ...formData, answers: newAnswers });
                          }}
                          placeholder={`Réponse ${String.fromCharCode(65 + index)}`}
                          className="flex-1 px-4 py-2 rounded-xl bg-dark-800 border border-dark-700 text-white placeholder-dark-500 focus:outline-none focus:border-primary-500 transition-colors"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Theme & Difficulty */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-dark-400 mb-2">Thème</label>
                    <select
                      value={formData.theme}
                      onChange={(e) => setFormData({ ...formData, theme: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-dark-800 border border-dark-700 text-white focus:outline-none focus:border-primary-500 transition-colors"
                    >
                      {THEMES.map((theme) => (
                        <option key={theme} value={theme}>
                          {theme}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm text-dark-400 mb-2">Difficulté</label>
                    <div className="flex gap-2">
                      {[1, 2, 3].map((level) => (
                        <button
                          key={level}
                          type="button"
                          onClick={() => setFormData({ ...formData, difficulty: level as 1 | 2 | 3 })}
                          className={cn(
                            "flex-1 py-3 rounded-xl font-medium transition-all",
                            formData.difficulty === level
                              ? level === 1
                                ? "bg-primary-500 text-white"
                                : level === 2
                                ? "bg-gold-500 text-dark-900"
                                : "bg-red-500 text-white"
                              : "bg-dark-700 text-dark-400 hover:bg-dark-600"
                          )}
                        >
                          {level === 1 ? "Facile" : level === 2 ? "Moyen" : "Difficile"}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Error */}
                {error && (
                  <div className="p-3 rounded-xl bg-red-500/20 border border-red-500/50 text-red-400 text-sm">
                    {error}
                  </div>
                )}

                {/* Success */}
                {success && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-3 rounded-xl bg-primary-500/20 border border-primary-500/50 text-primary-400 text-sm"
                  >
                    Question ajoutée avec succès !
                  </motion.div>
                )}

                {/* Actions */}
                <div className="flex gap-3 pt-2">
                  <Button type="submit" variant="primary" className="flex-1">
                    <Plus className="w-4 h-4 mr-2" />
                    Ajouter
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => {
                      setIsAdding(false);
                      setError("");
                    }}
                  >
                    Annuler
                  </Button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>

          {!isAdding && (
            <p className="text-dark-500 text-sm">
              Clique sur "Nouvelle" pour ajouter une question personnalisée.
            </p>
          )}
        </div>

        {/* Custom questions list */}
        {customQuestions.length > 0 && (
          <div className="glass rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-white">
                Questions ajoutées ({customQuestions.length})
              </h2>
              <Button onClick={clearCustom} variant="ghost" size="sm" className="text-red-400 hover:text-red-300">
                <Trash2 className="w-4 h-4 mr-2" />
                Tout supprimer
              </Button>
            </div>

            <div className="space-y-3">
              {customQuestions.map((q, index) => (
                <motion.div
                  key={q.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-start gap-4 p-4 rounded-xl bg-white/5"
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-medium mb-2 truncate">{q.question}</p>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-2 py-0.5 rounded text-xs bg-primary-500/20 text-primary-400">
                        {q.theme}
                      </span>
                      <span
                        className={cn(
                          "px-2 py-0.5 rounded text-xs",
                          q.difficulty === 1
                            ? "bg-green-500/20 text-green-400"
                            : q.difficulty === 2
                            ? "bg-gold-500/20 text-gold-400"
                            : "bg-red-500/20 text-red-400"
                        )}
                      >
                        {q.difficulty === 1 ? "Facile" : q.difficulty === 2 ? "Moyen" : "Difficile"}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => removeQuestion(q.id)}
                    className="p-2 rounded-lg text-dark-500 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
