"use client";

import { Question } from "./questions";
import { questions as defaultQuestions } from "./questions";

// Store simple en mémoire (pas de persistence)
let customQuestions: Question[] = [];
let listeners: Set<() => void> = new Set();

// Cache des snapshots pour éviter les boucles infinies avec useSyncExternalStore
let cachedAllQuestions: Question[] = [...defaultQuestions];
let cachedCustomQuestions: Question[] = [];
let cachedCounts = {
  total: defaultQuestions.length,
  default: defaultQuestions.length,
  custom: 0,
};

function updateCache() {
  cachedAllQuestions = [...defaultQuestions, ...customQuestions];
  cachedCustomQuestions = [...customQuestions];
  cachedCounts = {
    total: defaultQuestions.length + customQuestions.length,
    default: defaultQuestions.length,
    custom: customQuestions.length,
  };
}

export const questionsStore = {
  getAll: (): Question[] => {
    return cachedAllQuestions;
  },

  getCustom: (): Question[] => {
    return cachedCustomQuestions;
  },

  add: (question: Omit<Question, "id">): Question => {
    const newQuestion: Question = {
      ...question,
      id: Date.now(),
    };
    customQuestions = [...customQuestions, newQuestion];
    updateCache();
    listeners.forEach((listener) => listener());
    return newQuestion;
  },

  remove: (id: number): void => {
    customQuestions = customQuestions.filter((q) => q.id !== id);
    updateCache();
    listeners.forEach((listener) => listener());
  },

  clear: (): void => {
    customQuestions = [];
    updateCache();
    listeners.forEach((listener) => listener());
  },

  subscribe: (listener: () => void): (() => void) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },

  getCount: () => {
    return cachedCounts;
  },
};

// Hook React pour utiliser le store
import { useSyncExternalStore } from "react";

export function useQuestions() {
  const questions = useSyncExternalStore(
    questionsStore.subscribe,
    questionsStore.getAll,
    questionsStore.getAll
  );

  const customQs = useSyncExternalStore(
    questionsStore.subscribe,
    questionsStore.getCustom,
    questionsStore.getCustom
  );

  const counts = useSyncExternalStore(
    questionsStore.subscribe,
    questionsStore.getCount,
    questionsStore.getCount
  );

  return {
    questions,
    customQuestions: customQs,
    counts,
    addQuestion: questionsStore.add,
    removeQuestion: questionsStore.remove,
    clearCustom: questionsStore.clear,
  };
}
