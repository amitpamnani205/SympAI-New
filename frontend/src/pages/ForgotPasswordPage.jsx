import { useState } from "react";
import { Link } from "react-router-dom";
import "./ForgotPasswordPage.css";

export function ForgotPasswordPage() {
  const [email, setEmail] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!email.trim()) return;
    alert(`Password reset link sent to ${email.trim()}`);
  }

  return (
    <div className="forgot-root">
      <div className="forgot-card">
        <h1>Forgot Password</h1>
        <p>Enter your registered email to receive a reset link.</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="resetEmail">Email Address</label>
            <input
              id="resetEmail"
              type="email"
              placeholder="you@example.com"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <button type="submit">Send Reset Link</button>
        </form>

        <div className="back">
          <Link to="/login">← Back to Login</Link>
        </div>
      </div>
    </div>
  );
}

