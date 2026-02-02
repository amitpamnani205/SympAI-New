import { createContext, useContext, useEffect, useState } from "react";
import api from "./api"; // Import our axios instance

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // Add loading state

  useEffect(() => {
    checkAuth();
  }, []);

  async function checkAuth() {
    try {
      const res = await api.get("/auth/check");
      setUser(res.data);
    } catch (error) {
      console.log("Not authenticated", error);
      setUser(null);
    } finally {
      setLoading(false);
    }
  }

  async function login(email, password) {
    const res = await api.post("/auth/login", { email, password });
    setUser(res.data);
  }

  async function signup(payload) {
    const res = await api.post("/auth/signup", payload);
    setUser(res.data);
  }

  async function loginDoctor(email, password) {
    const res = await api.post("/doctors/login", { email, password });
    setUser(res.data);
  }

  async function signupDoctor(payload) {
    const res = await api.post("/doctors/signup", payload);
    setUser(res.data);
  }

  async function logout() {
    try {
      await api.post("/auth/logout");
      setUser(null);
    } catch (error) {
      console.error("Logout failed", error);
    }
  }

  const value = { user, login, logout, signup, loginDoctor, signupDoctor, loading };

  return <AuthContext.Provider value={value}>{!loading ? children : <div>Loading...</div>}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

