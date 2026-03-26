export type Category =
  | "addition"
  | "subtraction"
  | "multiplication"
  | "division"
  | "percentage";

export interface Problem {
  display: string;
  answer: number;
  category: Category;
}

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateAddition(threeDigit: boolean): Problem {
  const max = threeDigit ? 999 : 99;
  const a = randInt(1, max);
  const b = randInt(1, max);
  return { display: `${a} + ${b} =`, answer: a + b, category: "addition" };
}

function generateSubtraction(threeDigit: boolean): Problem {
  const max = threeDigit ? 999 : 99;
  let a = randInt(1, max);
  let b = randInt(1, max);
  if (b > a) [a, b] = [b, a];
  return { display: `${a} − ${b} =`, answer: a - b, category: "subtraction" };
}

function generateMultiplication(threeDigit: boolean): Problem {
  const a = randInt(2, threeDigit ? 99 : 12);
  const b = randInt(2, 12);
  return { display: `${a} × ${b} =`, answer: a * b, category: "multiplication" };
}

function generateDivision(threeDigit: boolean): Problem {
  const b = randInt(2, 12);
  const answer = randInt(1, threeDigit ? 99 : 12);
  const a = b * answer;
  return { display: `${a} ÷ ${b} =`, answer, category: "division" };
}

function generatePercentage(threeDigit: boolean): Problem {
  const percents = [5, 10, 15, 20, 25, 50, 75, 100];
  const x = percents[randInt(0, percents.length - 1)];
  const maxMult = threeDigit ? 250 : 50;
  const y = randInt(5, maxMult) * 4;
  const answer = Math.round((x / 100) * y * 100) / 100;
  return { display: `${x}% of ${y} =`, answer, category: "percentage" };
}

const generators: Record<Category, (threeDigit: boolean) => Problem> = {
  addition: generateAddition,
  subtraction: generateSubtraction,
  multiplication: generateMultiplication,
  division: generateDivision,
  percentage: generatePercentage,
};

export function generateProblem(enabledCategories: Category[], threeDigit = false): Problem {
  const cat = enabledCategories[randInt(0, enabledCategories.length - 1)];
  return generators[cat](threeDigit);
}

export function checkAnswer(problem: Problem, userInput: string): boolean {
  const parsed = parseFloat(userInput);
  if (isNaN(parsed)) return false;
  return Math.abs(parsed - problem.answer) < 0.01;
}

export function formatAnswer(answer: number): string {
  return Number.isInteger(answer) ? String(answer) : answer.toFixed(2);
}

export const ALL_CATEGORIES: Category[] = [
  "addition",
  "subtraction",
  "multiplication",
  "division",
  "percentage",
];

export const CATEGORY_LABELS: Record<Category, string> = {
  addition: "+",
  subtraction: "−",
  multiplication: "×",
  division: "÷",
  percentage: "%",
};
