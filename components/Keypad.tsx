"use client";

interface KeypadProps {
  onDigit: (d: string) => void;
  onBackspace: () => void;
  onSubmit: () => void;
  disabled: boolean;
}

const rows = [
  ["7", "8", "9"],
  ["4", "5", "6"],
  ["1", "2", "3"],
  [".", "0", "⌫"],
];

export default function Keypad({
  onDigit,
  onBackspace,
  onSubmit,
  disabled,
}: KeypadProps) {
  function handlePress(key: string) {
    if (disabled) return;
    if (key === "⌫") {
      onBackspace();
    } else {
      onDigit(key);
    }
  }

  return (
    <div className="w-full max-w-xs mx-auto px-3 pb-4">
      <div className="grid grid-cols-3 gap-2">
        {rows.flat().map((key) => (
          <button
            key={key}
            onClick={() => handlePress(key)}
            disabled={disabled}
            className="h-14 rounded-xl bg-gray-100 text-xl font-semibold
              active:bg-gray-300 transition-colors disabled:opacity-40
              select-none"
          >
            {key}
          </button>
        ))}
      </div>
      <button
        onClick={onSubmit}
        disabled={disabled}
        className="w-full h-14 mt-2 rounded-xl bg-blue-500 text-white
          font-bold text-xl active:bg-blue-700 transition-colors
          disabled:opacity-40 select-none"
      >
        Submit
      </button>
    </div>
  );
}
