"use client";

interface ProblemProps {
  display: string;
  userInput: string;
  feedback: "correct" | "incorrect" | null;
}

export default function Problem({ display, userInput, feedback }: ProblemProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <p className="text-3xl sm:text-4xl font-semibold text-gray-800">
        {display}
      </p>
      <div className="min-h-[3.5rem] flex items-center justify-center gap-3">
        <span className="text-4xl sm:text-5xl font-bold text-blue-600">
          {userInput}
        </span>
        {feedback ? (
          <span
            className={`text-3xl ${
              feedback === "correct" ? "text-green-500" : "text-red-500"
            }`}
          >
            {feedback === "correct" ? "✓" : "✗"}
          </span>
        ) : (
          <span className="text-4xl sm:text-5xl font-bold text-blue-400 cursor-blink" />
        )}
      </div>
    </div>
  );
}
