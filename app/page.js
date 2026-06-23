"use client";

import { useEffect, useMemo, useState } from "react";
import { tutors } from "../data/tutors";
import TutorCard from "../components/TutorCard";
import Filter from "../components/Filter";

export default function Home() {
  const [subject, setSubject] = useState("");
  const [sort, setSort] = useState("");
  const [mode, setMode] = useState("auth");
  const [authType, setAuthType] = useState("login");
  const [user, setUser] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  useEffect(() => {
    const saved = window.localStorage.getItem("tutor-platform-user");
    if (saved) {
      setUser(JSON.parse(saved));
      setMode("dashboard");
    }
  }, []);

  const filtered = useMemo(() => {
    let result = [...tutors].filter((t) => (subject ? t.subject === subject : true));

    if (sort === "asc") {
      result.sort((a, b) => a.rating - b.rating);
    } else if (sort === "desc") {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [subject, sort]);

  const handleAuth = (e) => {
    e.preventDefault();
    const nextUser = {
      name: authType === "register" ? form.name || "New student" : form.email.split("@")[0],
      email: form.email,
      role: "student",
    };
    setUser(nextUser);
    setMode("dashboard");
    window.localStorage.setItem("tutor-platform-user", JSON.stringify(nextUser));
  };

  const handleGuest = () => {
    const guestUser = { name: "Guest explorer", email: "guest@demo.local", role: "guest" };
    setUser(guestUser);
    setMode("dashboard");
    window.localStorage.setItem("tutor-platform-user", JSON.stringify(guestUser));
  };

  const handleLogout = () => {
    setUser(null);
    setMode("auth");
    window.localStorage.removeItem("tutor-platform-user");
  };

  return (
    <main style={{ minHeight: "100vh", background: "linear-gradient(135deg, #f5f7ff 0%, #eef2ff 100%)", color: "#111827", padding: "24px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gap: 20 }}>
        <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "white", borderRadius: 24, padding: "20px 24px", boxShadow: "0 10px 30px rgba(15,23,42,0.08)" }}>
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.25em", color: "#4f46e5", textTransform: "uppercase" }}>Tutor Platform</div>
            <h1 style={{ margin: "6px 0 0", fontSize: 28 }}>Find your perfect tutor</h1>
          </div>
          <div style={{ background: "#111827", color: "white", borderRadius: 16, padding: "10px 14px", minWidth: 160 }}>
            <div style={{ fontWeight: 700 }}>{user ? user.name : "Start now"}</div>
            <div style={{ fontSize: 13, color: "#cbd5e1" }}>{user ? (user.role === "guest" ? "Guest mode" : "Signed in") : "No account yet"}</div>
          </div>
        </header>

        {mode === "auth" ? (
          <section style={{ display: "grid", gap: 20, gridTemplateColumns: "1.1fr 0.9fr" }}>
            <div style={{ background: "white", borderRadius: 24, padding: 24, boxShadow: "0 10px 30px rgba(15,23,42,0.08)" }}>
              <div style={{ display: "inline-block", background: "#eef2ff", color: "#4338ca", padding: "6px 10px", borderRadius: 999, fontWeight: 700, fontSize: 13 }}>New experience</div>
              <h2 style={{ fontSize: 30, margin: "12px 0 8px" }}>Learn with confidence and clarity.</h2>
              <p style={{ color: "#4b5563", lineHeight: 1.6 }}>Browse tutors, compare ratings and join as a guest if you want to explore first.</p>
              <div style={{ display: "grid", gap: 12, marginTop: 20, gridTemplateColumns: "repeat(3, minmax(0, 1fr))" }}>
                <div style={{ background: "#f8fafc", borderRadius: 16, padding: 14 }}>
                  <div style={{ fontWeight: 700, fontSize: 18 }}>120+</div>
                  <div style={{ fontSize: 13, color: "#64748b" }}>Verified tutors</div>
                </div>
                <div style={{ background: "#f8fafc", borderRadius: 16, padding: 14 }}>
                  <div style={{ fontWeight: 700, fontSize: 18 }}>4.9/5</div>
                  <div style={{ fontSize: 13, color: "#64748b" }}>Average rating</div>
                </div>
                <div style={{ background: "#f8fafc", borderRadius: 16, padding: 14 }}>
                  <div style={{ fontWeight: 700, fontSize: 18 }}>&lt; 5 min</div>
                  <div style={{ fontSize: 13, color: "#64748b" }}>Fast booking</div>
                </div>
              </div>
            </div>

            <div style={{ background: "#111827", color: "white", borderRadius: 24, padding: 24, boxShadow: "0 10px 30px rgba(15,23,42,0.12)" }}>
              <div style={{ display: "flex", gap: 8, background: "rgba(255,255,255,0.1)", padding: 4, borderRadius: 999 }}>
                <button style={{ flex: 1, border: 0, padding: "10px 12px", borderRadius: 999, background: authType === "login" ? "white" : "transparent", color: authType === "login" ? "#111827" : "#e2e8f0", fontWeight: 700, cursor: "pointer" }} onClick={() => setAuthType("login")}>Sign in</button>
                <button style={{ flex: 1, border: 0, padding: "10px 12px", borderRadius: 999, background: authType === "register" ? "white" : "transparent", color: authType === "register" ? "#111827" : "#e2e8f0", fontWeight: 700, cursor: "pointer" }} onClick={() => setAuthType("register")}>Create account</button>
              </div>

              <form onSubmit={handleAuth} style={{ display: "grid", gap: 12, marginTop: 18 }}>
                {authType === "register" && (
                  <label style={{ display: "grid", gap: 6 }}>
                    <span>Full name</span>
                    <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} style={{ borderRadius: 14, border: "1px solid rgba(255,255,255,0.12)", background: "rgba(255,255,255,0.1)", padding: "12px 14px", color: "white" }} placeholder="Alex Morgan" required />
                  </label>
                )}
                <label style={{ display: "grid", gap: 6 }}>
                  <span>Email</span>
                  <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} style={{ borderRadius: 14, border: "1px solid rgba(255,255,255,0.12)", background: "rgba(255,255,255,0.1)", padding: "12px 14px", color: "white" }} placeholder="you@example.com" required />
                </label>
                <label style={{ display: "grid", gap: 6 }}>
                  <span>Password</span>
                  <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} style={{ borderRadius: 14, border: "1px solid rgba(255,255,255,0.12)", background: "rgba(255,255,255,0.1)", padding: "12px 14px", color: "white" }} placeholder="••••••••" required />
                </label>
                <button type="submit" style={{ border: 0, borderRadius: 14, padding: "12px 14px", background: "#4f46e5", color: "white", fontWeight: 700, cursor: "pointer" }}>{authType === "login" ? "Continue to dashboard" : "Create account"}</button>
              </form>
              <button onClick={handleGuest} style={{ marginTop: 12, width: "100%", border: "1px solid rgba(129,140,248,0.4)", borderRadius: 14, padding: "12px 14px", background: "transparent", color: "#c7d2fe", fontWeight: 700, cursor: "pointer" }}>Continue as guest</button>
            </div>
          </section>
        ) : (
          <section style={{ display: "grid", gap: 20 }}>
            <div style={{ background: "white", borderRadius: 24, padding: 20, boxShadow: "0 10px 30px rgba(15,23,42,0.08)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.25em", color: "#4f46e5", textTransform: "uppercase" }}>{user?.role === "guest" ? "Guest mode" : "Signed in"}</div>
                  <h2 style={{ margin: "6px 0 4px", fontSize: 24 }}>{user?.role === "guest" ? "Explore tutors without creating an account" : `Hello, ${user?.name}`}</h2>
                  <p style={{ margin: 0, color: "#4b5563" }}>Pick a tutor that fits your goals and schedule.</p>
                </div>
                <button onClick={handleLogout} style={{ border: "1px solid #e5e7eb", background: "white", borderRadius: 14, padding: "10px 14px", cursor: "pointer", fontWeight: 700 }}>Log out</button>
              </div>
            </div>

            <div style={{ display: "grid", gap: 20, gridTemplateColumns: "280px 1fr" }}>
              <aside style={{ background: "white", borderRadius: 24, padding: 20, boxShadow: "0 10px 30px rgba(15,23,42,0.08)" }}>
                <h3 style={{ margin: "0 0 12px", fontSize: 18 }}>Find a tutor</h3>
                <Filter setSubject={setSubject} setSort={setSort} />
              </aside>

              <div style={{ display: "grid", gap: 14 }}>
                {filtered.map((tutor) => (
                  <TutorCard key={tutor.id} tutor={tutor} />
                ))}
              </div>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}