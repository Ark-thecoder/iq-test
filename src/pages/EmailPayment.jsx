
import { useState, useRef, useEffect } from "react";

function EmailPayment({ selectedPlan }) {
  const [email, setEmail] = useState("");
  const [confirmEmail, setConfirmEmail] = useState("");
  const [showPayment, setShowPayment] = useState(false);

  const paymentSectionRef = useRef(null);

  const normalizedEmail = email.trim().toLowerCase();
  const normalizedConfirmEmail = confirmEmail.trim().toLowerCase();

  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail);
  const emailsMatch = normalizedEmail === normalizedConfirmEmail;

  const canProceed = validEmail && emailsMatch;

  const planName =
    selectedPlan === "basic" ? "IQ Level Report" : "Detailed IQ Report";

  const planPrice = selectedPlan === "basic" ? "₹19" : "₹29";

  useEffect(() => {
    if (showPayment && paymentSectionRef.current) {
      const timer = setTimeout(() => {
        paymentSectionRef.current.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }, 150);

      return () => clearTimeout(timer);
    }
  }, [showPayment]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!canProceed) return;

    setShowPayment(true);
  };

  return (
    <main className="email-payment-page">
      <div className="email-payment-container">

        <header className="email-payment-header">
          <span className="eyebrow">YOUR RESULTS ARE ALMOST READY</span>
          <h1>Get Your <span>Report</span></h1>
          <p>
            Enter your email address to receive your personalized
            PDF report.
          </p>
        </header>

        <div className="email-payment-layout">

          <section className="email-form-card">
            <form onSubmit={handleSubmit}>

              <div className="payment-step">
                <div className="step-heading">
                  <span className="step-number">01</span>
                  <div>
                    <h2>Email address</h2>
                    <p>Where should we send your report?</p>
                  </div>
                </div>

                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setShowPayment(false);
                  }}
                  required
                />
              </div>

              <div className="payment-step">
                <div className="step-heading">
                  <span className="step-number">02</span>
                  <div>
                    <h2>Confirm your email</h2>
                    <p>Make sure your email address is correct.</p>
                  </div>
                </div>

                <input
                  type="email"
                  placeholder="Re-enter your email"
                  value={confirmEmail}
                  onChange={(e) => {
                    setConfirmEmail(e.target.value);
                    setShowPayment(false);
                  }}
                  required
                />

                {confirmEmail && !emailsMatch && (
                  <p className="email-error">
                    Email addresses do not match.
                  </p>
                )}

                {email && !validEmail && (
                  <p className="email-error">
                    Please enter a valid email address.
                  </p>
                )}

                {canProceed && (
                  <p className="email-success">
                    ✓ Email addresses match.
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="email-submit-button"
                disabled={!canProceed}
              >
                Get Your Report
                <span>→</span>
              </button>

              <p className="email-privacy-note">
                Your email will be used to deliver your report.
              </p>

            </form>
          </section>

          <aside className="report-summary-card">
            <span className="summary-label">YOUR SELECTION</span>

            <div className="summary-icon">✦</div>

            <h2>{planName}</h2>
            <p>
              Your personalized cognitive assessment report
              in PDF format.
            </p>

            <div className="summary-divider"></div>

            <div className="summary-price-row">
              <span>Report price</span>
              <strong>{planPrice}</strong>
            </div>

            <div className="summary-includes">
              <span>✓</span> Digital PDF report
            </div>

            <div className="summary-includes">
              <span>✓</span> Delivered to your email
            </div>
          </aside>

        </div>

        {showPayment && (
          <section
            className="payment-qr-section"
            ref={paymentSectionRef}
            id="payment-qr"
          >
            <div className="step-heading">
              <span className="step-number">03</span>
              <div>
                <h2>Scan and pay</h2>
                <p>Complete your payment to receive your report.</p>
              </div>
            </div>

            <div className="payment-qr-placeholder">
              <div className="qr-icon">▦</div>
              <h3>PAYMENT QR</h3>
              <p>Scan to make payment</p>
              <span>Payment QR code will appear here.</span>
            </div>

            <p className="payment-email-reminder">
              Your report will be sent to{" "}
              <strong>{normalizedEmail}</strong> after payment
              is successfully verified.
            </p>
          </section>
        )}

        <footer className="email-payment-footer">
          <span>IQ TEST</span>
          <p>A little closer to understanding your abilities.</p>
        </footer>

      </div>
    </main>
  );
}

export default EmailPayment;
