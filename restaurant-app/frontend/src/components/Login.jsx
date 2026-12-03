import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { getApiError } from "../api/client.js";
import Scallop from "./Scallop.jsx";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || "/";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const user = await login(email, password);
      navigate(user.role === "admin" && from === "/" ? "/admin" : from);
    } catch (err) {
      setError(getApiError(err, "Login failed."));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main>
      <header className="page-head">
        <div className="wrap">
          <h1>Sign In</h1>
          <p>Access your saved address, order history, and table reservations.</p>
        </div>
        <Scallop />
      </header>

      <section className="wrap section">
        <div className="auth-box">
          <form className="form-card" onSubmit={handleSubmit}>
            <label>
              Email Address
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />
            </label>
            <label>
              Password
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />
            </label>
            {error && <p className="err" role="alert">{error}</p>}
            <button className="btn btn-sun btn-lg" type="submit" disabled={submitting}>
              {submitting ? "Signing in…" : "Sign In"}
            </button>
            <p className="muted auth-switch">
              New to What's Fare Fair?{" "}
              <Link to="/register" className="textlink">Create an account</Link>
            </p>
          </form>
        </div>
      </section>
    </main>
  );
}
