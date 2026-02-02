import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../lib/AuthContext.jsx";
import "./SignupPage.css"; // Reuse same CSS

export function DoctorSignupPage() {
    const navigate = useNavigate();
    const { signupDoctor } = useAuth();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [specialty, setSpecialty] = useState("");
    const [confirm, setConfirm] = useState("");

    async function handleSubmit(e) {
        e.preventDefault();
        if (!name.trim() || !email.trim() || !password.trim()) return;
        if (password !== confirm) {
            alert("Passwords do not match");
            return;
        }
        try {
            await signupDoctor({
                name: name.trim(),
                email: email.trim(),
                password: password.trim(),
                specialty: specialty.trim()
            });
            navigate("/doctor"); // Redirect to dashboard
        } catch (error) {
            alert("Signup failed: " + (error.response?.data?.message || "Something went wrong"));
        }
    }

    return (
        <div className="signup-root">
            <div className="signup-card">
                <h1>Doctor Registration</h1>
                <p>Join SympAI as a Medical Professional</p>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="name">Full Name</label>
                        <input
                            id="name"
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="specialty">Specialty</label>
                        <input
                            id="specialty"
                            type="text"
                            placeholder="e.g. Cardiologist"
                            required
                            value={specialty}
                            onChange={(e) => setSpecialty(e.target.value)}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input
                            id="email"
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input
                            id="password"
                            type="password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="confirm">Confirm Password</label>
                        <input
                            id="confirm"
                            type="password"
                            required
                            value={confirm}
                            onChange={(e) => setConfirm(e.target.value)}
                        />
                    </div>

                    <button type="submit">Register as Doctor</button>
                </form>

                <div className="login-link">
                    Already have an account? <Link to="/doctor-login">Login</Link>
                </div>
                <div className="login-link" style={{ marginTop: '5px' }}>
                    Are you a patient? <Link to="/signup">Register here</Link>
                </div>
            </div>
        </div>
    );
}
