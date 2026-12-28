
function TestDescription({ onBack, onStart }) {
  return (
    <div className="assessment-page">
      <style>{`
        .assessment-page {
          min-height: 100vh;
          background: #f7f8fc;
          color: #172033;
          font-family: 'DM Sans', sans-serif;
          padding-bottom: 60px;
        }

        .assessment-nav {
          min-height: 80px;
          padding: 0 9%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: white;
          border-bottom: 1px solid #eceef4;
        }

        .assessment-logo {
          font-family: 'Manrope', sans-serif;
          font-size: 26px;
          font-weight: 800;
          text-decoration: none;
          color: #172033;
        }

        .assessment-logo span {
          color: #635bdb;
        }

        .assessment-nav-button {
          padding: 10px 16px;
          background: #635bdb;
          color: white;
          border: none;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          transition: 0.2s;
        }

        .assessment-nav-button:hover {
          background: #5148c5;
        }

        .assessment-container {
          max-width: 850px;
          margin: 65px auto;
          padding: 0 25px;
        }

        .assessment-heading {
          text-align: center;
          margin-bottom: 40px;
        }

        .assessment-tag {
          display: inline-block;
          background: #eceaff;
          color: #635bdb;
          padding: 9px 17px;
          border-radius: 30px;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 1.5px;
        }

        .assessment-heading h1 {
          font-family: 'Manrope', sans-serif;
          font-size: clamp(34px, 5vw, 48px);
          line-height: 1.2;
          letter-spacing: -2px;
          margin: 23px 0 15px;
          color: #111827;
          font-weight: 800;
        }

        .assessment-heading h1 span {
          color: #635bdb;
        }

        .assessment-heading p {
          max-width: 620px;
          margin: auto;
          color: #707b90;
          font-size: 15px;
          line-height: 1.8;
        }

        .assessment-card {
          background: white;
          padding: 35px;
          border: 1px solid #eaecf3;
          border-radius: 18px;
          box-shadow: 0 12px 40px #20264a08;
          margin-bottom: 25px;
        }

        .assessment-card h2 {
          font-family: 'Manrope', sans-serif;
          font-size: 21px;
          margin-bottom: 25px;
          color: #111827;
          font-weight: 800;
        }

        .assessment-feature {
          display: flex;
          gap: 18px;
          align-items: flex-start;
          padding: 20px 0;
          border-bottom: 1px solid #eff0f5;
        }

        .assessment-feature:last-child {
          border-bottom: none;
          padding-bottom: 0;
        }

        .feature-icon {
          width: 46px;
          height: 46px;
          flex-shrink: 0;
          display: grid;
          place-items: center;
          border-radius: 12px;
          background: #f0efff;
          color: #635bdb;
          font-size: 22px;
        }

        .assessment-feature h3 {
          font-size: 15px;
          margin-bottom: 7px;
          color: #172033;
        }

        .assessment-feature p {
          color: #7b8497;
          font-size: 13px;
          line-height: 1.7;
        }

        .instruction-box {
          background: #f0efff;
          border: 1px solid #e4e1ff;
          padding: 30px 35px;
          border-radius: 18px;
          margin-bottom: 30px;
        }

        .instruction-box h2 {
          font-family: 'Manrope', sans-serif;
          font-size: 20px;
          margin-bottom: 20px;
          color: #111827;
          font-weight: 800;
        }

        .instruction-box ul {
          padding-left: 20px;
        }

        .instruction-box li {
          color: #5e687c;
          font-size: 14px;
          line-height: 2;
          padding-left: 5px;
          margin-bottom: 5px;
        }

        .assessment-actions {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 14px;
          margin-top: 35px;
        }

        .assessment-start {
          width: 100%;
          max-width: 420px;
          padding: 17px 25px;
          background: #635bdb;
          color: white;
          border: none;
          border-radius: 10px;
          font-size: 15px;
          font-weight: 700;
          cursor: pointer;
          transition: 0.2s;
        }

        .assessment-start:hover {
          background: #5148c5;
          transform: translateY(-2px);
        }

        .assessment-back {
          width: 100%;
          max-width: 420px;
          padding: 14px 25px;
          background: #fff0f0;
          color: #d63838;
          border: 1px solid #ffd4d4;
          border-radius: 10px;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          transition: 0.2s;
        }

        .assessment-back:hover {
          background: #ffe1e1;
        }

        .assessment-disclaimer {
          text-align: center;
          color: #939bad;
          font-size: 11px;
          line-height: 1.7;
          margin-top: 22px;
        }

        @media (max-width: 600px) {
          .assessment-nav {
            padding: 0 6%;
            min-height: 70px;
          }

          .assessment-container {
            margin: 40px auto;
            padding: 0 17px;
          }

          .assessment-card {
            padding: 24px 20px;
          }

          .instruction-box {
            padding: 25px 20px;
          }

          .assessment-heading h1 {
            letter-spacing: -1px;
          }

          .assessment-logo {
            font-size: 23px;
          }
        }
      `}</style>

      <nav className="assessment-nav">
        <div className="assessment-logo">
          IQ <span>Test</span>
        </div>

        <button
          className="assessment-nav-button"
          onClick={onStart}
        >
          Start Assessment →
        </button>
      </nav>

      <main className="assessment-container">
        <header className="assessment-heading">
          <span className="assessment-tag">
            YOUR ASSESSMENT BEGINS HERE
          </span>

          <h1>
            Understand how
            <br />
            <span>your mind works.</span>
          </h1>

          <p>
            Take a journey through different forms of reasoning.
            Challenge your thinking, explore problems and discover
            insights into your cognitive abilities.
          </p>
        </header>

        <section className="assessment-card">
          <h2>Inside the assessment</h2>

          <div className="assessment-feature">
            <div className="feature-icon">◈</div>
            <div>
              <h3>Mixed reasoning questions</h3>
              <p>
                Questions involving patterns, numbers, words,
                shapes and logical relationships.
              </p>
            </div>
          </div>

          <div className="assessment-feature">
            <div className="feature-icon">◷</div>
            <div>
              <h3>Timed experience</h3>
              <p>
                Complete the assessment within the allotted time.
                The timer starts when you begin.
              </p>
            </div>
          </div>

          <div className="assessment-feature">
            <div className="feature-icon">✦</div>
            <div>
              <h3>Optional detailed reports</h3>
              <p>
                The assessment is free. You can choose an optional
                paid report after submitting your answers.
              </p>
            </div>
          </div>
        </section>

        <section className="instruction-box">
          <h2>Before you start</h2>

          <ul>
            <li>Choose a quiet place where you can concentrate.</li>
            <li>Read every question carefully before answering.</li>
            <li>Complete the assessment independently.</li>
            <li>Do not use external help or search for answers.</li>
            <li>Once started, the timer cannot be paused.</li>
          </ul>
        </section>

        <div className="assessment-actions">
          <button
            className="assessment-start"
            onClick={onStart}
          >
            Start Assessment →
          </button>

          <button
            className="assessment-back"
            onClick={onBack}
          >
            ← Back to Home
          </button>
        </div>

        <p className="assessment-disclaimer">
          This is an educational cognitive assessment, not a clinical
          or diagnostic IQ test.
        </p>
      </main>
    </div>
  );
}

export default TestDescription;
