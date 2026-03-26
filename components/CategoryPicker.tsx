"use client";

import { Category, ALL_CATEGORIES, CATEGORY_LABELS } from "@/lib/problems";

interface CategoryPickerProps {
  categories: Record<Category, boolean>;
  onToggle: (cat: Category) => void;
  threeDigit: boolean;
  onThreeDigitToggle: () => void;
  onClose: () => void;
}

export default function CategoryPicker({
  categories,
  onToggle,
  threeDigit,
  onThreeDigitToggle,
  onClose,
}: CategoryPickerProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />
      <div className="relative w-full max-w-sm bg-white rounded-t-2xl p-6 pb-8">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          Practice Categories
        </h2>
        <div className="flex flex-wrap gap-3">
          {ALL_CATEGORIES.map((cat) => {
            const active = categories[cat];
            return (
              <button
                key={cat}
                onClick={() => onToggle(cat)}
                className={`px-5 py-2.5 rounded-full border-2 text-lg font-semibold transition-colors ${
                  active
                    ? "bg-blue-500 text-white border-blue-500"
                    : "bg-white text-gray-600 border-gray-300"
                }`}
              >
                {CATEGORY_LABELS[cat]}
              </button>
            );
          })}
        </div>
        <p className="text-sm text-gray-400 mt-4">
          Tap to toggle. At least one must be selected.
        </p>

        <div className="mt-6 flex items-center justify-between">
          <span className="text-lg font-semibold text-gray-800">
            3-digit numbers
          </span>
          <button
            onClick={onThreeDigitToggle}
            className={`w-12 h-7 rounded-full transition-colors relative ${
              threeDigit ? "bg-blue-500" : "bg-gray-300"
            }`}
          >
            <span
              className={`absolute top-0.5 left-0.5 w-6 h-6 rounded-full bg-white shadow transition-transform ${
                threeDigit ? "translate-x-5" : "translate-x-0"
              }`}
            />
          </button>
        </div>
      </div>
    </div>
  );
}
