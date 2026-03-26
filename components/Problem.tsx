"use client";

interface ProblemProps {
  display: string;
  userInput: string;
}

export default function Problem({ display, userInput }: ProblemProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <p className="text-3xl sm:text-4xl font-semibold text-gray-800">
        {display}
      </p>
      <div className="min-h-[3.5rem] flex items-center justify-center">
        <span className="text-4xl sm:text-5xl font-bold text-blue-600">
          {userInput}
        </span>
        <span className="text-4xl sm:text-5xl font-bold text-blue-400 cursor-blink" />
      </div>
    </div>
  );
}
