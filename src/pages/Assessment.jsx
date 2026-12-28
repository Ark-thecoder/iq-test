
import { useEffect, useState } from "react";

import { age8to12Questions } from "../data/age8to12";
import { age13to17Questions } from "../data/age13to17";
import { age18to29Questions } from "../data/age18to29";
import { age30plusQuestions } from "../data/age30plus";

const questionBanks = {
  "8-12": age8to12Questions,
  "13-17": age13to17Questions,
  "18-29": age18to29Questions,
  "30+": age30plusQuestions,
};

const CATEGORIES = [
  "Pattern Recognition",
  "Numerical Reasoning",
  "Logical Deduction",
  "Spatial Reasoning",
  "Verbal & Analogical Reasoning",
];

function shuffleArray(array) {
  const shuffled = [...array];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
}

function buildAssessment(selectedGroup) {
  const bank = questionBanks[selectedGroup];

  if (!bank) return [];

  const questionsPerCategory =
    selectedGroup === "8-12" ? 5 : 7;

  const selectedQuestions = [];

  for (const category of CATEGORIES) {
    const categoryQuestions = bank.filter(
      (question) => question.category === category
    );

    if (categoryQuestions.length < questionsPerCategory) {
      console.error(
        `Not enough questions in category: ${category}`
      );
      return [];
    }

    const shuffled = shuffleArray(categoryQuestions);

    selectedQuestions.push(
      ...shuffled.slice(0, questionsPerCategory)
    );
  }

  return shuffleArray(selectedQuestions);
}

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  return `${String(minutes).padStart(2, "0")}:${String(
    remainingSeconds
  ).padStart(2, "0")}`;
}

function Assessment({ selectedGroup, onUnlock }) {
  const initialDuration =
    selectedGroup === "8-12" ? 30 * 60 : 42 * 60;

  const [questions] = useState(
    () => buildAssessment(selectedGroup)
  );

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(initialDuration);
  const [submitted, setSubmitted] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("detailed");

  const totalQuestions = questions.length;
  const answeredCount = Object.keys(answers).length;

  // Internal score calculation for future report generation.
  const score = questions.reduce((total, question, index) => {
    return total + (
      answers[index] === question.correctAnswer ? 1 : 0
    );
  }, 0);

  const progress = totalQuestions
    ? ((currentQuestion + 1) / totalQuestions) * 100
    : 0;

  // Assessment timer
  useEffect(() => {
    if (submitted || totalQuestions === 0) return;

    const timer = setInterval(() => {
      setTimeLeft((previousTime) => {
        if (previousTime <= 1) {
          clearInterval(timer);
          return 0;
        }

        return previousTime - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [submitted, totalQuestions]);

  // Automatically submit when time expires
  useEffect(() => {
    if (timeLeft === 0 && !submitted) {
      setSubmitted(true);
    }
  }, [timeLeft, submitted]);

  if (totalQuestions === 0) {
    return (
      <div className="assessment-error">
        <h2>Assessment unavailable</h2>
        <p>
          No questions were found for this age group.
          Please check the question bank and try again.
        </p>
      </div>
    );
  }

  const question = questions[currentQuestion];

  const handleAnswer = (optionIndex) => {
    if (submitted) return;

    setAnswers((previousAnswers) => ({
      ...previousAnswers,
      [currentQuestion]: optionIndex,
    }));
  };

  const goToPrevious = () => {
    setCurrentQuestion((previous) =>
      Math.max(0, previous - 1)
    );
  };

  const goToNext = () => {
    setCurrentQuestion((previous) =>
      Math.min(totalQuestions - 1, previous + 1)
    );
  };

  const handleSubmit = () => {
    setSubmitted(true);
  };

  // Locked report screen
  if (submitted) {
    return (
      <div className="assessment-page">
        <style>{assessmentStyles}</style>

        <div className="assessment-result">
          <div className="result-icon">✓</div>

          <h1>Assessment completed</h1>

          <p className="result-description">
            Your responses have been recorded successfully.
            Your personalized report is ready to be unlocked.
          </p>

          <div className="locked-report">
            <div className="lock-icon">🔒</div>

            <h2>Know Yourself</h2>

            <p>
              Unlock your report to discover your reasoning
              performance and receive your personalized PDF.
            </p>
          </div>

          <div className="report-options">
            <button
              type="button"
              className={`report-option ${
                selectedPlan === "basic" ? "active" : ""
              }`}
              onClick={() => setSelectedPlan("basic")}
            >
              <span className="plan-name">
                IQ Level Report
              </span>

              <strong>₹19</strong>

              <span className="plan-description">
                Your estimated IQ level and score overview.
              </span>
            </button>

            <button
              type="button"
              className={`report-option ${
                selectedPlan === "detailed" ? "active" : ""
              }`}
              onClick={() => setSelectedPlan("detailed")}
            >
              <span className="plan-name">
                Detailed IQ Report
              </span>

              <span className="recommended-badge">
                RECOMMENDED
              </span>              

              <strong>₹29</strong>

              <span className="plan-description">
                A more detailed breakdown of your assessment
                performance.
              </span>
            </button>
          </div>

          <button
            type="button"
            className="unlock-button"
            onClick={() => onUnlock(selectedPlan)}
          >
            Unlock Report —{" "}
            {selectedPlan === "basic" ? "₹19" : "₹29"}
          </button>

          <p className="result-note">
            Your selected PDF report will be delivered to your
            email after successful payment.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="assessment-page">
      <style>{assessmentStyles}</style>

      <header className="assessment-header">
        <div className="assessment-logo">IQ Test</div>

        <div className="assessment-header-right">
          <span className="timer-label">Time remaining</span>

          <div
            className={`assessment-timer ${
              timeLeft <= 60 ? "timer-warning" : ""
            }`}
          >
            {formatTime(timeLeft)}
          </div>
        </div>
      </header>

      <main className="assessment-container">
        <div className="assessment-topline">
          <span>
            Question {currentQuestion + 1} of {totalQuestions}
          </span>

          <span>{selectedGroup} age group</span>
        </div>

        <div
          className="progress-track"
          role="progressbar"
          aria-valuenow={currentQuestion + 1}
          aria-valuemin={1}
          aria-valuemax={totalQuestions}
        >
          <div
            className="progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>

        <section className="question-card">
          <div className="question-number">
            QUESTION {String(currentQuestion + 1).padStart(2, "0")}
          </div>

          <div className="question-category">
            {question.category}
          </div>

          <h1>{question.question}</h1>

          <div className="options-list">
            {question.options.map((option, index) => {
              const isSelected =
                answers[currentQuestion] === index;

              return (
                <button
                  key={`${question.id}-${index}`}
                  type="button"
                  className={`option-button ${
                    isSelected ? "selected" : ""
                  }`}
                  onClick={() => handleAnswer(index)}
                  aria-pressed={isSelected}
                >
                  <span className="option-letter">
                    {String.fromCharCode(65 + index)}
                  </span>

                  <span className="option-text">
                    {option}
                  </span>

                  {isSelected && (
                    <span className="option-check">✓</span>
                  )}
                </button>
              );
            })}
          </div>
        </section>

        <div className="question-navigation">
          <button
            type="button"
            className="previous-button"
            onClick={goToPrevious}
            disabled={currentQuestion === 0}
          >
            ← Previous
          </button>

          {currentQuestion < totalQuestions - 1 ? (
            <button
              type="button"
              className="next-button"
              onClick={goToNext}
            >
              Next Question →
            </button>
          ) : (
            <button
              type="button"
              className="submit-button"
              onClick={handleSubmit}
            >
              Submit Assessment
            </button>
          )}
        </div>

        <p className="assessment-footer-note">
          {answeredCount} of {totalQuestions} questions answered.
          Your answers are maintained while you navigate.
        </p>
      </main>
    </div>
  );
}

const assessmentStyles = `
  .assessment-page {
    min-height: 100vh;
    background: #f8f9fc;
    color: #172033;
    font-family: Arial, sans-serif;
    padding-bottom: 60px;
  }

  .assessment-header {
    height: 82px;
    padding: 0 8%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: #ffffff;
    border-bottom: 1px solid #e9ebf2;
  }

  .assessment-logo {
    font-size: 23px;
    font-weight: 800;
    letter-spacing: -0.8px;
  }

  .assessment-header-right {
    display: flex;
    align-items: center;
    gap: 14px;
  }

  .timer-label {
    color: #697386;
    font-size: 13px;
  }

  .assessment-timer {
    background: #f0efff;
    color: #635bdb;
    padding: 10px 17px;
    border-radius: 9px;
    font-size: 17px;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
  }

  .assessment-timer.timer-warning {
    background: #fff0f0;
    color: #d14343;
  }

  .assessment-container {
    max-width: 760px;
    width: 90%;
    margin: 55px auto 0;
  }

  .assessment-topline {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    color: #697386;
    font-size: 14px;
    margin-bottom: 13px;
  }

  .progress-track {
    width: 100%;
    height: 7px;
    background: #e7e9f1;
    border-radius: 20px;
    overflow: hidden;
    margin-bottom: 30px;
  }

  .progress-fill {
    height: 100%;
    background: #635bdb;
    border-radius: 20px;
    transition: width 0.25s ease;
  }

  .question-card {
    background: #ffffff;
    border: 1px solid #e9ebf2;
    border-radius: 18px;
    padding: 38px;
    box-shadow: 0 8px 30px rgba(23, 32, 51, 0.04);
  }

  .question-number {
    color: #635bdb;
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 1.4px;
    margin-bottom: 20px;
  }

  .question-category {
    display: inline-block;
    color: #635bdb;
    background: #f0efff;
    padding: 7px 12px;
    border-radius: 7px;
    font-size: 12px;
    font-weight: 700;
    margin-bottom: 18px;
  }

  .question-card h1 {
    font-size: 25px;
    line-height: 1.5;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    margin: 0 0 25px;
    color: #172033;
  }

  .options-list {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .option-button {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 15px;
    padding: 16px;
    background: #ffffff;
    border: 1px solid #e3e6ef;
    border-radius: 11px;
    text-align: left;
    color: #293449;
    font-size: 15px;
    cursor: pointer;
    transition: 0.2s ease;
  }

  .option-button:hover {
    border-color: #9b95ed;
    background: #fafaff;
  }

  .option-button.selected {
    border: 1.5px solid #635bdb;
    background: #f3f2ff;
    color: #453db6;
  }

  .option-letter {
    width: 29px;
    height: 29px;
    display: grid;
    place-items: center;
    border-radius: 8px;
    background: #f0f1f6;
    color: #596174;
    font-weight: 700;
    flex-shrink: 0;
  }

  .selected .option-letter {
    background: #635bdb;
    color: #ffffff;
  }

  .option-text {
    white-space: pre-wrap;
    overflow-wrap: anywhere;
  }

  .option-check {
    margin-left: auto;
    font-weight: 800;
  }

  .question-navigation {
    display: flex;
    justify-content: space-between;
    gap: 15px;
    margin-top: 25px;
  }

  .previous-button,
  .next-button,
  .submit-button {
    border: none;
    border-radius: 10px;
    padding: 14px 22px;
    font-size: 14px;
    font-weight: 700;
    cursor: pointer;
  }

  .previous-button {
    background: #ffffff;
    border: 1px solid #e1e4ed;
    color: #4b5568;
  }

  .previous-button:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  .next-button,
  .submit-button {
    background: #635bdb;
    color: #ffffff;
  }

  .next-button:hover,
  .submit-button:hover {
    background: #5149c5;
  }

  .assessment-footer-note {
    text-align: center;
    color: #8991a1;
    font-size: 12px;
    margin-top: 25px;
  }

  .assessment-result {
    max-width: 600px;
    width: 90%;
    margin: 100px auto;
    padding: 45px;
    background: #ffffff;
    border: 1px solid #e9ebf2;
    border-radius: 18px;
    text-align: center;
  }

  .result-icon {
    width: 58px;
    height: 58px;
    display: grid;
    place-items: center;
    margin: 0 auto 22px;
    border-radius: 50%;
    background: #eeedff;
    color: #635bdb;
    font-size: 28px;
    font-weight: 800;
  }

  .assessment-result h1 {
    font-size: 28px;
    margin-bottom: 10px;
    color: #B42332;
  }  

  .assessment-result h2 {
    font-size: 28px;
    margin-bottom: 10px;
    color: #494bc8;
  }  

  .result-description {
    color: #b58a16;
    line-height: 1.6;
    font-weight: 600;
  }

  .locked-report {
    margin: 28px 0;
    padding: 25px;
    background: #f8f9fc;
    border-radius: 14px;
  }

  .lock-icon {
    font-size: 30px;
    margin-bottom: 12px;
  }

  .locked-report h2 {
    font-size: 19px;
    margin: 0 0 9px;
  }

  .locked-report p {
    color: #697386;
    font-size: 13px;
    line-height: 1.6;
    margin: 0;
  }

  .report-options {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 14px;
    margin: 25px 0;
  }

  .report-option {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
    padding: 20px;
    background: #ffffff;
    border: 1.5px solid #e3e6ef;
    border-radius: 12px;
    text-align: left;
    cursor: pointer;
    transition: 0.2s ease;
  }

  .report-option:hover {
    border-color: #9b95ed;
  }

  .report-option.active {
    border: 2px solid #635bdb;
    background: #f3f2ff;
    box-shadow: 0 5px 18px rgba(99, 91, 219, 0.12);
    transform: translateY(-2px);
  }

  .plan-name {
    font-size: 14px;
    font-weight: 700;
    color: #172033;
  }

  .recommended-badge {
    background: #eeedff;
    color: #5149c5;
    padding: 5px 9px;
    border-radius: 5px;
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 0.6px;
  }

  .report-option strong {
    font-size: 27px;
    color: #635bdb;
  }

  .plan-description {
    color: #697386;
    font-size: 13px;
    line-height: 1.6;
  }

  .unlock-button {
    width: 100%;
    padding: 16px;
    border: none;
    border-radius: 10px;
    background: #635bdb;
    color: #ffffff;
    font-size: 15px;
    font-weight: 700;
    cursor: pointer;
    transition: 0.2s ease;
  }

  .unlock-button:hover {
    background: #5149c5;
  }

  .result-note {
    color: #850ee0;
    font-size: 15px;
    line-height: 1.6;
    margin-top: 20px;
  }

  .assessment-error {
    max-width: 600px;
    margin: 100px auto;
    padding: 30px;
    text-align: center;
    color: #172033;
  }

  @media (max-width: 600px) {
    .assessment-header {
      padding: 0 5%;
    }

    .assessment-container {
      margin-top: 35px;
    }

    .question-card {
      padding: 24px 18px;
    }

    .question-card h1 {
      font-size: 21px;
    }

    .question-navigation {
      flex-direction: column-reverse;
    }

    .question-navigation button {
      width: 100%;
    }

    .assessment-result {
      padding: 30px 20px;
      margin-top: 55px;
    }

    .report-options {
      grid-template-columns: 1fr;
    }
  }
`;

export default Assessment;
