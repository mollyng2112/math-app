"use client";

interface FeedbackProps {
  state: "correct" | "incorrect" | null;
  correctAnswer: string;
}

export default function Feedback({ state, correctAnswer }: FeedbackProps) {
  if (!state) return null;

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      <div
        className={`px-6 py-4 rounded-2xl text-2xl font-bold ${
          state === "correct"
            ? "bg-green-100 text-green-600"
            : "bg-red-100 text-red-600"
        }`}
      >
        {state === "correct" ? (
          "✓ Correct!"
        ) : (
          <span>✗ Answer: {correctAnswer}</span>
        )}
      </div>
    </div>
  );
}
