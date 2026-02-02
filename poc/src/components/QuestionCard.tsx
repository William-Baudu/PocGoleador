"use client";

import { memo, useCallback } from "react";
import { motion } from "framer-motion";
import { Question } from "@/lib/questions";
import { cn } from "@/lib/utils";

interface QuestionCardProps {
  question: Question;
  selectedAnswer: number | null;
  correctAnswer: number | null;
  onAnswer: (index: number) => void;
  disabled?: boolean;
  questionNumber: number;
  totalQuestions: number;
}

const AnswerButton = memo(function AnswerButton({
  answer,
  index,
  isSelected,
  isCorrect,
  isWrong,
  showResult,
  disabled,
  onClick,
}: {
  answer: string;
  index: number;
  isSelected: boolean;
  isCorrect: boolean;
  isWrong: boolean;
  showResult: boolean;
  disabled: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "w-full p-4 md:p-5 rounded-xl text-left transition-colors duration-150",
        "border-2 font-medium active:scale-[0.98]",
        !showResult && !isSelected && "glass border-transparent hover:border-primary-500/50 hover:bg-white/10",
        !showResult && isSelected && "bg-primary-500/20 border-primary-500 text-white",
        showResult && isCorrect && "bg-primary-500/20 border-primary-500 text-primary-400",
        showResult && isWrong && "bg-red-500/20 border-red-500 text-red-400",
        showResult && !isCorrect && !isWrong && "glass border-transparent opacity-50",
        disabled && !showResult && "cursor-not-allowed"
      )}
    >
      <div className="flex items-center gap-4">
        <span
          className={cn(
            "w-10 h-10 rounded-lg flex items-center justify-center font-bold text-lg shrink-0",
            !showResult && !isSelected && "bg-dark-800 text-dark-400",
            !showResult && isSelected && "bg-primary-500 text-white",
            showResult && isCorrect && "bg-primary-500 text-white",
            showResult && isWrong && "bg-red-500 text-white",
            showResult && !isCorrect && !isWrong && "bg-dark-800 text-dark-500"
          )}
        >
          {String.fromCharCode(65 + index)}
        </span>

        <span
          className={cn(
            "flex-1 text-base md:text-lg",
            !showResult && "text-white",
            showResult && isCorrect && "text-primary-400",
            showResult && isWrong && "text-red-400",
            showResult && !isCorrect && !isWrong && "text-dark-500"
          )}
        >
          {answer}
        </span>

        {showResult && isCorrect && (
          <div className="w-8 h-8 rounded-full bg-primary-500 flex items-center justify-center shrink-0">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        )}
        {showResult && isWrong && (
          <div className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center shrink-0">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
        )}
      </div>
    </button>
  );
});

export const QuestionCard = memo(function QuestionCard({
  question,
  selectedAnswer,
  correctAnswer,
  onAnswer,
  disabled,
  questionNumber,
  totalQuestions,
}: QuestionCardProps) {
  const showResult = correctAnswer !== null;

  const handleClick = useCallback(
    (index: number) => {
      if (!disabled) {
        onAnswer(index);
      }
    },
    [disabled, onAnswer]
  );

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.2 }}
      className="w-full max-w-2xl mx-auto"
    >
      {/* Question header */}
      <div className="flex items-center justify-between mb-6">
        <span className="px-3 py-1 rounded-full bg-primary-500/20 text-primary-400 text-sm font-medium">
          {question.theme}
        </span>
        <span className="text-dark-400 text-sm">
          Question {questionNumber}/{totalQuestions}
        </span>
      </div>

      {/* Question */}
      <div className="glass rounded-2xl p-6 md:p-8 mb-6">
        <h2 className="text-xl md:text-2xl font-semibold text-white leading-relaxed">
          {question.question}
        </h2>
      </div>

      {/* Answers */}
      <div className="grid gap-3">
        {question.answers.map((answer, index) => {
          const isSelected = selectedAnswer === index;
          const isCorrect = correctAnswer === index;
          const isWrong = showResult && isSelected && !isCorrect;

          return (
            <AnswerButton
              key={index}
              answer={answer}
              index={index}
              isSelected={isSelected}
              isCorrect={isCorrect}
              isWrong={isWrong}
              showResult={showResult}
              disabled={disabled || false}
              onClick={() => handleClick(index)}
            />
          );
        })}
      </div>
    </motion.div>
  );
});
