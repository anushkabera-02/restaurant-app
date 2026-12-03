import { useEffect, useState } from "react";
import api, { getApiError } from "../api/client.js";
import { useAuth } from "../context/AuthContext.jsx";
import Scallop from "./Scallop.jsx";

export default function Contact() {
  const { user } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    subject: "",
    message: "",
  });
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (user) {
      setForm((prev) => ({
        ...prev,
        name: prev.name || user.name || "",
        email: prev.email || user.email || "",
      }));
    }
  }, [user]);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function handleSubmit(e) {
    e.preventDefault();
    setSending(true);
    setError("");
    setSent(false);
    try {
      await api.post("/contact", form);
      setSent(true);
      setForm((prev) => ({ ...prev, subject: "", message: "" }));
    } catch (err) {
      setError(getApiError(err, "Could not send message."));
    } finally {
      setSending(false);
    }
  }

  return (
    <main>
      <header className="page-head">
        <div className="wrap">
          <h1>Contact Us</h1>
          <p>Questions about catering, ingredients, or feedback? Drop us a message.</p>
        </div>
        <Scallop />
      </header>

      <section className="wrap section">
        <div className="order-layout">
          <form className="form-card" onSubmit={handleSubmit}>
            <label>
              Your Name
              <input name="name" value={form.name} onChange={change} required />
            </label>
            <label>
              Email Address
              <input type="email" name="email" value={form.email} onChange={change} required />
            </label>
            <label>
              Subject
              <input name="subject" value={form.subject} onChange={change} placeholder="Feedback, catering, allergy inquiry…" />
            </label>
            <label>
              Message
              <textarea name="message" value={form.message} onChange={change} rows={4} minLength={5} required />
            </label>
            {error && <p className="err" role="alert">{error}</p>}
            {sent && (
              <p className="ok-msg" role="status">
                Thank you! Your message has been saved and our team will respond soon.
              </p>
            )}
            <button className="btn btn-sun btn-lg" type="submit" disabled={sending}>
              {sending ? "Sending…" : "Send Message"}
            </button>
          </form>

          <aside className="ticket">
            <h3>Visit Us</h3>
            <p className="muted">What's Fare Fair Kitchen</p>
            <div className="perf" />
            <dl>
              <div><dt>Address</dt><dd>12 Lake Road, Bhubaneswar</dd></div>
              <div><dt>Phone</dt><dd>+91 98765 43210</dd></div>
              <div><dt>Email</dt><dd>hello@whatsfarefair.com</dd></div>
            </dl>
          </aside>
        </div>
      </section>
    </main>
  );
}
