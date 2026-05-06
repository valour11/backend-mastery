"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Quiz } from "@/types";

interface QuizComponentProps extends Quiz {
  className?: string;
}

export function QuizComponent({ question, options, correctAnswer, explanation, className }: QuizComponentProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);

  const isCorrect = selected === correctAnswer;

  const handleSelect = (optionId: string) => {
    if (showResult) return;
    setSelected(optionId);
  };

  const handleSubmit = () => {
    if (!selected) return;
    setShowResult(true);
  };

  const handleReset = () => {
    setSelected(null);
    setShowResult(false);
  };

  return (
    <div className={cn("rounded-xl border border-border bg-surface p-6 space-y-4", className)}>
      <h4 className="font-semibold text-base text-foreground">
        Quick Check
      </h4>
      <p className="text-sm text-foreground/80">{question}</p>

      <div className="space-y-2">
        {options.map((option) => {
          const isSelected = selected === option.id;
          const isCorrectOption = option.id === correctAnswer;
          const showFeedback = showResult && (isSelected || isCorrectOption);

          return (
            <button
              key={option.id}
              onClick={() => handleSelect(option.id)}
              disabled={showResult}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-lg border text-left text-sm transition-all",
                showFeedback
                  ? isCorrectOption
                    ? "border-success/50 bg-success/10 text-success"
                    : isSelected
                      ? "border-danger/50 bg-danger/10 text-danger"
                      : "border-border bg-surface-elevated text-muted-foreground"
                  : isSelected
                    ? "border-primary/50 bg-primary/10 text-foreground"
                    : "border-border bg-surface-elevated text-foreground/80 hover:bg-surface-hover"
              )}
            >
              <span
                className={cn(
                  "w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0",
                  showFeedback && isCorrectOption
                    ? "border-success bg-success text-primary-foreground"
                    : showFeedback && isSelected && !isCorrectOption
                      ? "border-danger bg-danger text-white"
                      : isSelected
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border-strong"
                )}
              >
                {showFeedback && isCorrectOption && <Check className="w-3 h-3" />}
                {showFeedback && isSelected && !isCorrectOption && <X className="w-3 h-3" />}
              </span>
              <span>{option.text}</span>
            </button>
          );
        })}
      </div>

      {!showResult ? (
        <button
          onClick={handleSubmit}
          disabled={!selected}
          className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary-hover disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Check Answer
        </button>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-3"
        >
          <div
            className={cn(
              "p-3 rounded-lg text-sm",
              isCorrect ? "bg-success/10 text-success" : "bg-danger/10 text-danger"
            )}
          >
            {isCorrect ? "Correct! Well done." : "Not quite. Review the explanation below."}
          </div>
          <p className="text-sm text-foreground/70 leading-relaxed">{explanation}</p>
          <button
            onClick={handleReset}
            className="text-sm text-primary hover:text-primary-hover transition-colors"
          >
            Try again
          </button>
        </motion.div>
      )}
    </div>
  );
}
