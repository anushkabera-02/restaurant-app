import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { getApiError } from "../api/client.js";
import Scallop from "./Scallop.jsx";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    address: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      await register(form);
      navigate("/menu");
    } catch (err) {
      setError(getApiError(err, "Registration failed."));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main>
      <header className="page-head">
        <div className="wrap">
          <h1>Create Account</h1>
          <p>Join What's Fare Fair for faster checkout, order tracking, and table bookings.</p>
        </div>
        <Scallop />
      </header>

      <section className="wrap section">
        <div className="auth-box">
          <form className="form-card" onSubmit={handleSubmit}>
            <label>
              Full Name
              <input name="name" value={form.name} onChange={change} autoComplete="name" required />
            </label>
            <label>
              Email Address
              <input type="email" name="email" value={form.email} onChange={change} autoComplete="email" required />
            </label>
            <label>
              Mobile Number
              <input
                name="mobile"
                value={form.mobile}
                onChange={change}
                pattern="[0-9]{10}"
                maxLength={10}
                inputMode="numeric"
                title="Enter a 10 digit mobile number"
                autoComplete="tel"
              />
            </label>
            <label>
              Default Delivery Address
              <textarea name="address" value={form.address} onChange={change} rows={2} autoComplete="street-address" />
            </label>
            <label>
              Password (minimum 6 characters)
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={change}
                minLength={6}
                autoComplete="new-password"
                required
              />
            </label>
            {error && <p className="err" role="alert">{error}</p>}
            <button className="btn btn-sun btn-lg" type="submit" disabled={submitting}>
              {submitting ? "Creating account…" : "Create Account"}
            </button>
            <p className="muted auth-switch">
              Already have an account?{" "}
              <Link to="/login" className="textlink">Sign in</Link>
            </p>
          </form>
        </div>
      </section>
    </main>
  );
}
