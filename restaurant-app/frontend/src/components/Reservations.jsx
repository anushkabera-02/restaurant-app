import { useEffect, useState } from "react";
import api, { getApiError } from "../api/client.js";
import { useAuth } from "../context/AuthContext.jsx";
import Scallop from "./Scallop.jsx";

const TIME_SLOTS = [
  "12:00 PM",
  "01:00 PM",
  "02:00 PM",
  "06:30 PM",
  "07:30 PM",
  "08:30 PM",
  "09:30 PM",
];

export default function Reservations() {
  const { user, isAuthenticated } = useAuth();
  const today = new Date().toISOString().split("T")[0];

  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    mobile: user?.mobile || "",
    date: today,
    timeSlot: "07:30 PM",
    guests: 2,
    specialRequest: "",
  });
  const [mine, setMine] = useState([]);
  const [success, setSuccess] = useState(null);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (user) {
      setForm((prev) => ({
        ...prev,
        name: prev.name || user.name || "",
        email: prev.email || user.email || "",
        mobile: prev.mobile || user.mobile || "",
      }));
    }
  }, [user]);

  const loadMine = () => {
    if (!isAuthenticated) return;
    api
      .get("/reservations/my")
      .then((res) => setMine(res.data))
      .catch(() => {});
  };

  useEffect(() => {
    loadMine();
  }, [isAuthenticated]);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    setSuccess(null);
    try {
      const res = await api.post("/reservations", form);
      setSuccess(res.data);
      setForm((prev) => ({ ...prev, specialRequest: "" }));
      loadMine();
    } catch (err) {
      setError(getApiError(err, "Could not book table."));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main>
      <header className="page-head">
        <div className="wrap">
          <h1>Reserve a Table</h1>
          <p>Book your table ahead of time — open Tuesday through Sunday.</p>
        </div>
        <Scallop />
      </header>

      <section className="wrap section">
        <div className="order-layout">
          <form className="form-card" onSubmit={handleSubmit}>
            <label>
              Guest Name
              <input name="name" value={form.name} onChange={change} required />
            </label>
            <label>
              Email Address
              <input type="email" name="email" value={form.email} onChange={change} required />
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
                required
              />
            </label>
            <div className="two-col">
              <label>
                Date
                <input type="date" name="date" min={today} value={form.date} onChange={change} required />
              </label>
              <label>
                Time Slot
                <select name="timeSlot" value={form.timeSlot} onChange={change}>
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>{slot}</option>
                  ))}
                </select>
              </label>
            </div>
            <label>
              Number of Guests (1–20)
              <input type="number" name="guests" min={1} max={20} value={form.guests} onChange={change} required />
            </label>
            <label>
              Special Requests (optional)
              <textarea name="specialRequest" value={form.specialRequest} onChange={change} rows={2} placeholder="Window seat, birthday celebration, allergy note…" />
            </label>
            {error && <p className="err" role="alert">{error}</p>}
            {success && (
              <p className="ok-msg" role="status">
                Table request received for {success.guests} guest(s) on {success.date} at {success.timeSlot} (Status: {success.status}).
              </p>
            )}
            <button className="btn btn-sun btn-lg" type="submit" disabled={submitting}>
              {submitting ? "Booking Table…" : "Confirm Reservation"}
            </button>
          </form>

          <aside className="ticket">
            <h3>Dining Notes</h3>
            <p className="muted">What's Fare Fair Dining Room</p>
            <div className="perf" />
            <dl>
              <div><dt>Tue – Sat</dt><dd>11:00 – 22:00</dd></div>
              <div><dt>Sunday</dt><dd>12:00 – 20:00</dd></div>
              <div><dt>Monday</dt><dd>Closed</dd></div>
            </dl>
            <p className="muted" style={{ fontSize: "0.95rem" }}>
              Tables are held for 15 minutes past the reservation time.
            </p>
          </aside>
        </div>

        {isAuthenticated && mine.length > 0 && (
          <div style={{ marginTop: 48 }}>
            <div className="section-head">
              <h2>Your Reservations</h2>
            </div>
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Guests</th>
                    <th>Status</th>
                    <th>Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {mine.map((r) => (
                    <tr key={r._id}>
                      <td>{r.date}</td>
                      <td>{r.timeSlot}</td>
                      <td>{r.guests}</td>
                      <td>
                        <span className={`badge badge-${(r.status || "Pending").toLowerCase()}`}>
                          {r.status}
                        </span>
                      </td>
                      <td>{r.specialRequest || "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
