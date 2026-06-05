import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function Login() {
  const [form,    setForm]    = useState({ email: "", password: "" });
  const [error,   setError]   = useState(null);
  const [loading, setLoading] = useState(false);

  const { login } = useContext(AuthContext);
  const navigate  = useNavigate();

  const handleSubmit = async () => {
    if (!form.email || !form.password) { setError("Please fill in all fields"); return; }
    setLoading(true);
    setError(null);
    try {
      const res  = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Login failed");
      login(data.token, data.user);
      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f8f8f6", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem" }}>
      <div style={{ background: "#fff", border: "1px solid #ececec", borderRadius: 16, padding: "2.5rem", width: "100%", maxWidth: 400 }}>
        <h1 style={{ fontSize: "1.5rem", fontWeight: 700, marginBottom: "0.25rem" }}>Welcome back</h1>
        <p style={{ color: "#6b7280", fontSize: 14, marginBottom: "1.75rem" }}>Sign in to your ShopAlpha account</p>

        {[["Email", "email", "you@example.com", "email"], ["Password", "password", "••••••••", "password"]].map(([label, name, ph, type]) => (
          <div key={name} style={{ marginBottom: "1rem" }}>
            <label style={{ display: "block", fontSize: 13, fontWeight: 500, marginBottom: 6, color: "#374151" }}>{label}</label>
            <input type={type} placeholder={ph} value={form[name]}
              onChange={e => setForm(f => ({ ...f, [name]: e.target.value }))}
              onKeyDown={e => e.key === "Enter" && handleSubmit()}
              style={{ width: "100%", padding: "10px 12px", border: "1px solid #d1d5db", borderRadius: 8, fontSize: 14, outline: "none", boxSizing: "border-box" }} />
          </div>
        ))}

        {error && <p style={{ color: "#dc2626", fontSize: 13, marginBottom: "1rem" }}>{error}</p>}

        <button onClick={handleSubmit} disabled={loading} style={{
          width: "100%", padding: "12px", background: loading ? "#6b7280" : "#1a1a2e",
          color: "#fff", border: "none", borderRadius: 10, fontSize: 15, fontWeight: 600,
          cursor: loading ? "not-allowed" : "pointer"
        }}>
          {loading ? "Signing in…" : "Sign in"}
        </button>

        <p style={{ textAlign: "center", marginTop: "1.25rem", fontSize: 14, color: "#6b7280" }}>
          Don't have an account?{" "}
          <Link to="/register" style={{ color: "#1a1a2e", fontWeight: 600 }}>Sign up</Link>
        </p>
      </div>
    </div>
  );
}
