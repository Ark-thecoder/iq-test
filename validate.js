
import { age30plusQuestions } from "./src/data/age30plus.js";

const EXPECTED_TOTAL = 160;

const EXPECTED_CATEGORIES = [
  "Pattern Recognition",
  "Numerical Reasoning",
  "Logical Deduction",
  "Spatial Reasoning",
  "Verbal & Analogical Reasoning",
];

const EXPECTED_DIFFICULTIES = {
  Easy: 8,
  Medium: 16,
  Hard: 8,
};

const CATEGORY_PREFIXES = {
  "Pattern Recognition": "P-30-",
  "Numerical Reasoning": "N-30-",
  "Logical Deduction": "L-30-",
  "Spatial Reasoning": "S-30-",
  "Verbal & Analogical Reasoning": "V-30-",
};

const questions = age30plusQuestions;

const errors = [];
const warnings = [];

const ids = new Set();
const categoryCounts = {};
const difficultyCounts = {};

let validQuestionCount = 0;

for (const category of EXPECTED_CATEGORIES) {
  categoryCounts[category] = 0;

  difficultyCounts[category] = {
    Easy: 0,
    Medium: 0,
    Hard: 0,
  };
}

// Check total question count
if (questions.length !== EXPECTED_TOTAL) {
  errors.push(
    `Expected ${EXPECTED_TOTAL} questions, found ${questions.length}.`
  );
}

// Validate every question
questions.forEach((q, index) => {
  const questionNumber = index + 1;
  let valid = true;

  // Required fields
  const requiredFields = [
    "id",
    "category",
    "difficulty",
    "question",
    "options",
    "correctAnswer",
  ];

  for (const field of requiredFields) {
    if (q[field] === undefined || q[field] === null) {
      errors.push(
        `Question ${questionNumber}: Missing field "${field}".`
      );
      valid = false;
    }
  }

  if (!valid) return;

  // ID validation
  if (typeof q.id !== "string" || q.id.trim() === "") {
    errors.push(`Question ${questionNumber}: Invalid ID.`);
    valid = false;
  } else {
    if (ids.has(q.id)) {
      errors.push(`Duplicate ID found: ${q.id}`);
      valid = false;
    }

    ids.add(q.id);

    const expectedPrefix = CATEGORY_PREFIXES[q.category];

    if (expectedPrefix && !q.id.startsWith(expectedPrefix)) {
      errors.push(
        `${q.id}: ID prefix does not match category "${q.category}".`
      );
      valid = false;
    }

    const idPattern = /^(P|N|L|S|V)-30-\d{2}$/;

    if (!idPattern.test(q.id)) {
      errors.push(`${q.id}: Invalid ID format.`);
      valid = false;
    }
  }

  // Category validation
  if (!EXPECTED_CATEGORIES.includes(q.category)) {
    errors.push(
      `${q.id}: Invalid category "${q.category}".`
    );
    valid = false;
  } else {
    categoryCounts[q.category]++;
  }

  // Difficulty validation
  if (!Object.hasOwn(EXPECTED_DIFFICULTIES, q.difficulty)) {
    errors.push(
      `${q.id}: Invalid difficulty "${q.difficulty}".`
    );
    valid = false;
  } else if (EXPECTED_CATEGORIES.includes(q.category)) {
    difficultyCounts[q.category][q.difficulty]++;
  }

  // Question text validation
  if (
    typeof q.question !== "string" ||
    q.question.trim() === ""
  ) {
    errors.push(`${q.id}: Question text is empty or invalid.`);
    valid = false;
  }

  // Options validation
  if (!Array.isArray(q.options)) {
    errors.push(`${q.id}: Options must be an array.`);
    valid = false;
  } else {
    if (q.options.length !== 4) {
      errors.push(
        `${q.id}: Expected 4 options, found ${q.options.length}.`
      );
      valid = false;
    }

    if (
      q.options.some(
        option =>
          typeof option !== "string" ||
          option.trim() === ""
      )
    ) {
      errors.push(`${q.id}: One or more options are empty or invalid.`);
      valid = false;
    }

    const normalizedOptions = q.options.map(option =>
      typeof option === "string"
        ? option.trim().toLowerCase()
        : ""
    );

    if (
      new Set(normalizedOptions).size !== normalizedOptions.length
    ) {
      errors.push(`${q.id}: Duplicate options found.`);
      valid = false;
    }
  }

  // Correct answer validation
  if (
    !Number.isInteger(q.correctAnswer) ||
    q.correctAnswer < 0 ||
    q.correctAnswer > 3
  ) {
    errors.push(
      `${q.id}: correctAnswer must be an integer from 0 to 3.`
    );
    valid = false;
  }

  if (valid) {
    validQuestionCount++;
  }
});

// Check category counts
for (const category of EXPECTED_CATEGORIES) {
  if (categoryCounts[category] !== 32) {
    errors.push(
      `${category}: Expected 32 questions, found ${categoryCounts[category]}.`
    );
  }

  for (const difficulty of Object.keys(EXPECTED_DIFFICULTIES)) {
    const actual = difficultyCounts[category][difficulty];
    const expected = EXPECTED_DIFFICULTIES[difficulty];

    if (actual !== expected) {
      errors.push(
        `${category}: Expected ${expected} ${difficulty} questions, found ${actual}.`
      );
    }
  }
}

// Final report
console.log("\n========== AGE 30+ VALIDATION ==========\n");

console.log(`Total questions: ${questions.length}`);
console.log(`Unique IDs: ${ids.size}`);
console.log(`Structurally valid questions: ${validQuestionCount}`);

console.log("\nCategory counts:");

for (const category of EXPECTED_CATEGORIES) {
  console.log(`\n${category}: ${categoryCounts[category]}`);

  for (const difficulty of Object.keys(EXPECTED_DIFFICULTIES)) {
    console.log(
      `  ${difficulty}: ${difficultyCounts[category][difficulty]}`
    );
  }
}

console.log("\n========== VALIDATION RESULT ==========\n");

if (errors.length === 0) {
  console.log("SUCCESS: All structural checks passed.");
} else {
  console.log(`FAILED: ${errors.length} error(s) found.\n`);

  errors.forEach((error, index) => {
    console.log(`${index + 1}. ${error}`);
  });
}

if (warnings.length > 0) {
  console.log("\nWarnings:");
  warnings.forEach(warning => console.log(`- ${warning}`));
}

console.log("\n=======================================\n");
