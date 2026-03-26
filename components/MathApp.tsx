"use client";

import { useState, useEffect, useCallback } from "react";
import {
  Category,
  Problem as ProblemType,
  generateProblem,
  checkAnswer,
  formatAnswer,
} from "@/lib/problems";
import Problem from "./Problem";
import Keypad from "./Keypad";
import Feedback from "./Feedback";
import CategoryPicker from "./CategoryPicker";

function getEnabled(cats: Record<Category, boolean>): Category[] {
  return (Object.keys(cats) as Category[]).filter((c) => cats[c]);
}

export default function MathApp() {
  const [categories, setCategories] = useState<Record<Category, boolean>>({
    addition: true,
    subtraction: true,
    multiplication: true,
    division: false,
    percentage: false,
  });
  const [problem, setProblem] = useState<ProblemType | null>(null);
  const [input, setInput] = useState("");
  const [score, setScore] = useState(0);
  const [total, setTotal] = useState(0);
  const [feedback, setFeedback] = useState<"correct" | "incorrect" | null>(
    null
  );
  const [firstTry, setFirstTry] = useState(true);
  const [threeDigit, setThreeDigit] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  // Generate first problem on mount
  useEffect(() => {
    setProblem(generateProblem(getEnabled(categories), threeDigit));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleDigit = useCallback(
    (d: string) => {
      if (feedback) return;
      setInput((prev) => {
        if (d === "." && prev.includes(".")) return prev;
        if (prev.length >= 7) return prev;
        return prev + d;
      });
    },
    [feedback]
  );

  const handleBackspace = useCallback(() => {
    if (feedback) return;
    setInput((prev) => prev.slice(0, -1));
  }, [feedback]);

  const handleSubmit = useCallback(() => {
    if (feedback || !input || !problem) return;
    const correct = checkAnswer(problem, input);
    if (correct) {
      setTotal((t) => t + 1);
      if (firstTry) setScore((s) => s + 1);
      setFeedback("correct");
    } else {
      setFirstTry(false);
      setFeedback("incorrect");
    }
  }, [feedback, input, problem]);

  // After feedback: advance on correct, clear input on incorrect
  useEffect(() => {
    if (!feedback) return;
    const timer = setTimeout(() => {
      if (feedback === "correct") {
        setFeedback(null);
        setInput("");
        setProblem(generateProblem(getEnabled(categories), threeDigit));
        setFirstTry(true);
      } else {
        setFeedback(null);
        setInput("");
      }
    }, 1200);
    return () => clearTimeout(timer);
  }, [feedback, categories]);

  // Keyboard support for desktop
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key >= "0" && e.key <= "9") handleDigit(e.key);
      else if (e.key === ".") handleDigit(".");
      else if (e.key === "Backspace") handleBackspace();
      else if (e.key === "Enter") handleSubmit();
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [handleDigit, handleBackspace, handleSubmit]);

  function toggleCategory(cat: Category) {
    setCategories((prev) => {
      const next = { ...prev, [cat]: !prev[cat] };
      const enabled = getEnabled(next);
      if (enabled.length === 0) return prev; // keep at least one
      return next;
    });
  }

  if (!problem) return null;

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 max-w-sm mx-auto">
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 py-3 bg-white shadow-sm">
        <span className="text-lg font-semibold text-gray-700">
          First try: {score}/{total}
        </span>
        <button
          onClick={() => setShowSettings(true)}
          className="w-10 h-10 flex items-center justify-center rounded-full
            hover:bg-gray-100 text-gray-500 text-xl"
          aria-label="Settings"
        >
          ⚙
        </button>
      </div>

      {/* Problem area */}
      <div className="flex-1 flex items-center justify-center relative px-4">
        <Problem display={problem.display} userInput={input} />
        <Feedback
          state={feedback}
          correctAnswer={formatAnswer(problem.answer)}
        />
      </div>

      {/* Keypad */}
      <Keypad
        onDigit={handleDigit}
        onBackspace={handleBackspace}
        onSubmit={handleSubmit}
        disabled={feedback !== null}
      />

      {/* Category picker overlay */}
      {showSettings && (
        <CategoryPicker
          categories={categories}
          onToggle={toggleCategory}
          threeDigit={threeDigit}
          onThreeDigitToggle={() => setThreeDigit((v) => !v)}
          onClose={() => setShowSettings(false)}
        />
      )}
    </div>
  );
}
