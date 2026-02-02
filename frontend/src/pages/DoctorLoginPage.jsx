import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../lib/AuthContext.jsx";
import "./LoginPage.css"; // Reuse same CSS for consistent theme

export function DoctorLoginPage() {
    const navigate = useNavigate();
    const { loginDoctor } = useAuth();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    async function handleSubmit(e) {
        e.preventDefault();
        if (!email.trim() || !password.trim()) return;
        try {
            await loginDoctor(email.trim(), password.trim());
            navigate("/doctor"); // Redirect to dashboard
        } catch (error) {
            alert("Login failed: " + (error.response?.data?.message || "Invalid credentials"));
        }
    }

    return (
        <div className="login-root">
            <div className="login-container">
                <div className="logo">
                    <h1>SympAI</h1>
                    <p>For Doctors</p>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            placeholder="doctor@hospital.com"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            placeholder="Enter your password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    <div className="actions">
                        <Link to="/forgot-password">Forgot password?</Link>
                    </div>

                    <button className="login-btn" type="submit">
                        Login as Doctor
                    </button>
                </form>

                <div className="divider">OR</div>

                <div className="signup">
                    Are you a patient? <Link to="/login">Login here</Link>
                </div>
                <div className="signup" style={{ marginTop: '10px' }}>
                    New Doctor? <Link to="/doctor-signup">Register here</Link>
                </div>
            </div>
        </div>
    );
}
