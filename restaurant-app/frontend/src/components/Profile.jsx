import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { getApiError } from "../api/client.js";
import Scallop from "./Scallop.jsx";

export default function Profile() {
  const { user, isAuthenticated, isAdmin, updateProfile, logout, loading } = useAuth();
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    address: "",
    currentPassword: "",
    newPassword: "",
  });
  const [savedMsg, setSavedMsg] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user) {
      setForm((prev) => ({
        ...prev,
        name: user.name || "",
        mobile: user.mobile || "",
        address: user.address || "",
      }));
    }
  }, [user]);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setSavedMsg("");
    setError("");
    try {
      const payload = {
        name: form.name,
        mobile: form.mobile,
        address: form.address,
      };
      if (form.newPassword) {
        payload.currentPassword = form.currentPassword;
        payload.newPassword = form.newPassword;
      }
      await updateProfile(payload);
      setForm((prev) => ({ ...prev, currentPassword: "", newPassword: "" }));
      setSavedMsg("Profile updated successfully.");
    } catch (err) {
      setError(getApiError(err, "Could not update profile."));
    } finally {
      setSaving(false);
    }
  }

  return (
    <main>
      <header className="page-head">
        <div className="wrap">
          <h1>Your Profile</h1>
          <p>{isAuthenticated ? `Signed in as ${user.email}` : "Sign in to manage your profile."}</p>
        </div>
        <Scallop />
      </header>

      <section className="wrap section">
        {!loading && !isAuthenticated ? (
          <div className="empty">
            <h2>Not signed in</h2>
            <p className="muted">Sign in to view and edit your profile details.</p>
            <Link className="btn btn-sun" to="/login">Sign In</Link>
          </div>
        ) : (
          <div className="order-layout">
            <form className="form-card" onSubmit={handleSubmit}>
              <label>
                Full Name
                <input name="name" value={form.name} onChange={change} required />
              </label>
              <label>
                Mobile Number
                <input name="mobile" value={form.mobile} onChange={change} pattern="[0-9]{10}" maxLength={10} />
              </label>
              <label>
                Default Delivery Address
                <textarea name="address" value={form.address} onChange={change} rows={3} />
              </label>
              <hr className="divider" />
              <label>
                Current Password (only if changing password)
                <input type="password" name="currentPassword" value={form.currentPassword} onChange={change} />
              </label>
              <label>
                New Password
                <input type="password" name="newPassword" value={form.newPassword} onChange={change} minLength={6} />
              </label>

              {error && <p className="err" role="alert">{error}</p>}
              {savedMsg && <p className="ok-msg" role="status">{savedMsg}</p>}

              <div className="actions">
                <button className="btn btn-sun" type="submit" disabled={saving}>
                  {saving ? "Saving…" : "Save Changes"}
                </button>
                <button className="btn btn-outline" type="button" onClick={logout}>
                  Sign Out
                </button>
              </div>
            </form>

            <aside className="ticket">
              <h3>Account Summary</h3>
              <p className="muted">{user?.email}</p>
              <div className="perf" />
              <dl>
                <div><dt>Role</dt><dd style={{ textTransform: "capitalize" }}>{user?.role}</dd></div>
                <div><dt>Member Since</dt><dd>{user?.createdAt ? new Date(user.createdAt).toLocaleDateString("en-IN") : "—"}</dd></div>
              </dl>
              <div className="actions" style={{ marginTop: 18 }}>
                <Link className="btn btn-ink btn-sm" to="/orders">Order History</Link>
                <Link className="btn btn-outline btn-sm" to="/reservations">My Reservations</Link>
                {isAdmin && <Link className="btn btn-sun btn-sm" to="/admin">Admin Panel</Link>}
              </div>
            </aside>
          </div>
        )}
      </section>
    </main>
  );
}
