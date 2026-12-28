
import { useState } from "react";
import "./App.css";

import TestDescription from "./pages/TestDescription";
import AgeGroupSelection from "./pages/AgeGroupSelection";
import Assessment from "./pages/Assessment";
import EmailPayment from "./pages/EmailPayment";

function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [selectedGroup, setSelectedGroup] = useState("");
  const [selectedPlan, setSelectedPlan] = useState("detailed");

  const openDescription = () => {
    setCurrentPage("description");
  };

  const openAgeSelection = () => {
    setCurrentPage("age-selection");
  };

  const startAssessment = (group) => {
    setSelectedGroup(group);
    setCurrentPage("assessment");
  };

  const openEmailPayment = (plan) => {
    setSelectedPlan(plan);
    setCurrentPage("email-payment");
  };

  const goHome = () => {
    setCurrentPage("home");
  };

  if (currentPage === "description") {
    return (
      <TestDescription
        onBack={goHome}
        onStart={openAgeSelection}
      />
    );
  }

  if (currentPage === "age-selection") {
    return (
      <AgeGroupSelection
        onBack={() => setCurrentPage("description")}
        onProceed={startAssessment}
      />
    );
  }

  if (currentPage === "assessment") {
    return (
      <Assessment
        selectedGroup={selectedGroup}
        onUnlock={openEmailPayment}
      />
    );
  }

  if (currentPage === "email-payment") {
    return (
      <EmailPayment selectedPlan={selectedPlan} />
    );
  }

  return (
    <div className="website">
      <nav className="navbar">
        <div className="logo">
          IQ <span>Test</span>
        </div>

        <button
          className="nav-button"
          onClick={openDescription}
        >
          Take Test →
        </button>
      </nav>

      <main>
        <section className="hero" id="start">
          <div className="hero-content">
            <span className="eyebrow">
              THINK. REASON. DISCOVER.
            </span>

            <h1>
              Discover the way
              <br />
              <span>your mind works.</span>
            </h1>

            <p>
              Explore your reasoning abilities through a carefully
              designed cognitive assessment. Challenge yourself
              and discover your strengths.
            </p>

            <button
              className="primary-button"
              onClick={openDescription}
            >
              Explore the Assessment <span>→</span>
            </button>

            <div className="hero-note">
              Free assessment <span>•</span> Optional paid reports
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-card">
              <div className="visual-top">
                <span>COGNITIVE EXPLORATION</span>
                <span>01 / 06</span>
              </div>

              <div className="pattern">
                <div>△</div>
                <div>○</div>
                <div>□</div>
                <div>◇</div>
              </div>

              <div className="visual-bottom">
                <span>Think beyond the obvious.</span>
                <span>✦</span>
              </div>
            </div>

            <div className="decor decor-one"></div>
            <div className="decor decor-two"></div>
          </div>
        </section>

        <section className="intro section" id="about">
          <span className="eyebrow">
            UNDERSTANDING INTELLIGENCE
          </span>

          <h2>More than just a number.</h2>

          <p>
            Cognitive assessments explore different ways of thinking,
            from recognising patterns to solving problems. They can
            offer useful insights into your reasoning abilities,
            but they cannot capture every aspect of intelligence.
          </p>
        </section>

        <section className="abilities section" id="abilities">
          <span className="eyebrow">
            EXPLORE YOUR THINKING
          </span>

          <h2>What will you explore?</h2>

          <div className="ability-grid">
            <div className="ability-card">
              <span>01</span>
              <h3>Pattern Recognition</h3>
              <p>
                Identify relationships and patterns in visual information.
              </p>
            </div>

            <div className="ability-card">
              <span>02</span>
              <h3>Numerical Reasoning</h3>
              <p>
                Explore number relationships and mathematical logic.
              </p>
            </div>

            <div className="ability-card">
              <span>03</span>
              <h3>Spatial Reasoning</h3>
              <p>
                Understand shapes, positions and visual transformations.
              </p>
            </div>

            <div className="ability-card">
              <span>04</span>
              <h3>Verbal Reasoning</h3>
              <p>
                Explore relationships between words and concepts.
              </p>
            </div>

            <div className="ability-card">
              <span>05</span>
              <h3>Logical Reasoning</h3>
              <p>
                Analyse information and draw logical conclusions.
              </p>
            </div>

            <div className="ability-card">
              <span>06</span>
              <h3>Working Memory</h3>
              <p>
                Explore your ability to retain and use information.
              </p>
            </div>
          </div>
        </section>

        <section className="how section" id="how-it-works">
          <span className="eyebrow">THE PROCESS</span>

          <h2>Simple. Focused. Insightful.</h2>

          <div className="steps">
            <div>
              <span>01</span>
              <h3>Take the assessment</h3>
              <p>
                Answer a series of carefully designed questions.
              </p>
            </div>

            <div>
              <span>02</span>
              <h3>Get your results</h3>
              <p>
                Complete the assessment and receive your score.
              </p>
            </div>

            <div>
              <span>03</span>
              <h3>Explore your report</h3>
              <p>
                Choose an optional report for more detailed insights.
              </p>
            </div>
          </div>
        </section>

        <section className="final-cta">
          <span className="eyebrow">
            YOUR JOURNEY STARTS HERE
          </span>

          <h2>Ready to challenge your mind?</h2>

          <p>
            The assessment is free. Detailed reports are optional.
          </p>

          <button
            className="primary-button"
            onClick={openDescription}
          >
            Start Your Assessment →
          </button>
        </section>
      </main>

      <footer>
        <a href="#" className="logo">
          IQ<span>Test.</span>
        </a>

        <p>
          This assessment is for informational and educational purposes.
          It is not a clinical or diagnostic IQ test.
        </p>

        <span>© 2026 IQ Test. All rights reserved.</span>
      </footer>
    </div>
  );
}

export default App;

