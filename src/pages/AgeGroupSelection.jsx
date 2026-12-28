
import { useState } from "react";

const ageGroups = [
  {
    id: "8-12",
    title: "8–12 years",
    description: "Developing reasoning",
    detail: "Basic patterns, simple logic and visual reasoning.",
  },
  {
    id: "13-17",
    title: "13–17 years",
    description: "Growing analytical ability",
    detail: "More complex patterns, numerical and abstract reasoning.",
  },
  {
    id: "18-29",
    title: "18–29 years",
    description: "Advanced reasoning",
    detail: "Advanced abstract, spatial and logical reasoning.",
  },
  {
    id: "30+",
    title: "30+ years",
    description: "Mature reasoning",
    detail: "A varied mix of logical, abstract and analytical reasoning.",
  },
];

function AgeGroupSelection({ onBack, onProceed }) {
  const [selectedGroup, setSelectedGroup] = useState("");

  const handleProceed = () => {
    if (selectedGroup) {
      onProceed(selectedGroup);
    }
  };

  return (
    <div className="age-selection-page">
      <style>{`
        .age-selection-page {
          min-height: 100vh;
          background: #f8f9fc;
          color: #172033;
          font-family: Arial, sans-serif;
          padding-bottom: 60px;
        }

        .age-selection-nav {
          height: 82px;
          padding: 0 8%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: #ffffff;
          border-bottom: 1px solid #e9ebf2;
        }

        .age-selection-logo {
          font-size: 23px;
          font-weight: 800;
          letter-spacing: -0.8px;
        }

        .age-selection-timer {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 9px 15px;
          background: #f5f4ff;
          border: 1px solid #e9e7ff;
          border-radius: 9px;
        }

        .age-selection-timer-label {
          color: #85899a;
          font-size: 12px;
        }

        .age-selection-timer-value {
          color: #635bdb;
          font-size: 17px;
          font-weight: 700;
          font-variant-numeric: tabular-nums;
        }

        .age-selection-container {
          max-width: 900px;
          width: 90%;
          margin: 55px auto 0;
        }

        .age-selection-heading {
          text-align: center;
          margin-bottom: 38px;
        }

        .age-selection-eyebrow {
          color: #635bdb;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          margin-bottom: 13px;
        }

        .age-selection-heading h1 {
          color: #172033;
          font-size: 34px;
          letter-spacing: -1px;
          margin: 0 0 13px;
        }

        .age-selection-heading p {
          max-width: 600px;
          margin: 0 auto;
          color: #697386;
          font-size: 15px;
          line-height: 1.7;
        }

        .age-reasons {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 15px;
          margin-bottom: 40px;
        }

        .age-reason-card {
          background: #ffffff;
          border: 1px solid #e9ebf2;
          border-radius: 13px;
          padding: 20px;
        }

        .age-reason-card h3 {
          font-size: 15px;
          color: #172033;
          margin: 0 0 9px;
        }

        .age-reason-card p {
          color: #737d90;
          font-size: 13px;
          line-height: 1.6;
          margin: 0;
        }

        .age-groups-heading {
          margin-bottom: 17px;
        }

        .age-groups-heading h2 {
          font-size: 20px;
          color: #172033;
          margin: 0 0 7px;
        }

        .age-groups-heading p {
          color: #737d90;
          font-size: 13px;
          margin: 0;
        }

        .age-groups-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 15px;
        }

        .age-group-card {
          position: relative;
          background: #ffffff;
          border: 1.5px solid #e3e6ef;
          border-radius: 14px;
          padding: 23px;
          text-align: left;
          cursor: pointer;
          transition: 0.2s ease;
          color: #172033;
        }

        .age-group-card:hover {
          border-color: #aaa5ed;
          transform: translateY(-2px);
        }

        .age-group-card.selected {
          border-color: #635bdb;
          background: #f7f6ff;
          box-shadow: 0 0 0 3px rgba(99, 91, 219, 0.08);
        }

        .age-group-card h3 {
          font-size: 21px;
          margin: 0 0 7px;
        }

        .age-group-description {
          display: block;
          color: #635bdb;
          font-size: 13px;
          font-weight: 700;
          margin-bottom: 11px;
        }

        .age-group-detail {
          display: block;
          color: #737d90;
          font-size: 13px;
          line-height: 1.6;
        }

        .age-selected-indicator {
          position: absolute;
          top: 18px;
          right: 18px;
          width: 22px;
          height: 22px;
          display: grid;
          place-items: center;
          border: 1px solid #d9dce7;
          border-radius: 50%;
          color: transparent;
          font-size: 12px;
        }

        .age-group-card.selected .age-selected-indicator {
          background: #635bdb;
          border-color: #635bdb;
          color: #ffffff;
        }

        .age-selection-actions {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          margin-top: 28px;
        }

        .age-back-button,
        .age-proceed-button {
          border-radius: 10px;
          padding: 14px 22px;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
        }

        .age-back-button {
          background: #ffffff;
          color: #4b5568;
          border: 1px solid #e1e4ed;
        }

        .age-proceed-button {
          background: #635bdb;
          color: #ffffff;
          border: none;
          transition: 0.2s ease;
        }

        .age-proceed-button:hover:not(:disabled) {
          background: #5149c5;
        }

        .age-proceed-button:disabled {
          background: #b9b6e9;
          cursor: not-allowed;
        }

        .age-selection-disclaimer {
          margin-top: 25px;
          color: #8991a1;
          font-size: 12px;
          line-height: 1.6;
          text-align: center;
        }

        @media (max-width: 650px) {
          .age-selection-nav {
            padding: 0 5%;
          }

          .age-selection-container {
            margin-top: 38px;
          }

          .age-selection-heading h1 {
            font-size: 27px;
          }

          .age-reasons {
            grid-template-columns: 1fr;
          }

          .age-groups-grid {
            grid-template-columns: 1fr;
          }

          .age-selection-actions {
            flex-direction: column-reverse;
          }

          .age-selection-actions button {
            width: 100%;
          }
        }
      `}</style>

      <header className="age-selection-nav">
        <div className="age-selection-logo">IQ Test</div>

        <div className="age-selection-timer">
          <span className="age-selection-timer-label">
            Test duration
          </span>
          <span className="age-selection-timer-value">
            {selectedGroup === "8-12"
              ? "30:00"
              : selectedGroup
                ? "42:00"
                : "--:--"}
          </span>
        </div>
      </header>

      <main className="age-selection-container">
        <section className="age-selection-heading">
          <div className="age-selection-eyebrow">
            Before you begin
          </div>

          <h1>Select Your Age Group</h1>

          <p>
            Your age helps us select the appropriate question set for
            this assessment. Choose the group that includes your age.
          </p>
        </section>

        <section className="age-reasons">
          <div className="age-reason-card">
            <h3>Age-appropriate questions</h3>
            <p>
              Reasoning tasks can be designed with different levels of
              complexity for different age ranges.
            </p>
          </div>

          <div className="age-reason-card">
            <h3>Balanced assessment</h3>
            <p>
              Selecting an age group helps us choose the intended
              question set for your assessment.
            </p>
          </div>

          <div className="age-reason-card">
            <h3>Age-aware design</h3>
            <p>
              Different age groups may require different question
              formats and difficulty levels.
            </p>
          </div>
        </section>

        <section>
          <div className="age-groups-heading">
            <h2>Choose your age range</h2>
            <p>Select one option to continue.</p>
          </div>

          <div className="age-groups-grid">
            {ageGroups.map((group) => (
              <button
                type="button"
                key={group.id}
                className={`age-group-card ${
                  selectedGroup === group.id ? "selected" : ""
                }`}
                onClick={() => setSelectedGroup(group.id)}
                aria-pressed={selectedGroup === group.id}
              >
                <span className="age-selected-indicator">✓</span>

                <h3>{group.title}</h3>

                <span className="age-group-description">
                  {group.description}
                </span>

                <span className="age-group-detail">
                  {group.detail}
                </span>
              </button>
            ))}
          </div>
        </section>

        <div className="age-selection-actions">
          <button
            type="button"
            className="age-back-button"
            onClick={onBack}
          >
            ← Back
          </button>

          <button
            type="button"
            className="age-proceed-button"
            onClick={handleProceed}
            disabled={!selectedGroup}
          >
            Proceed to Assessment →
          </button>
        </div>

        <p className="age-selection-disclaimer">
          These age ranges are initial design categories. The current
          assessment has not yet been scientifically validated or
          normed for these groups.
        </p>
      </main>
    </div>
  );
}

export default AgeGroupSelection;
