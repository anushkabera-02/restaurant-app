import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api, { getApiError } from "../api/client.js";
import { useAuth } from "../context/AuthContext.jsx";
import Scallop from "./Scallop.jsx";
import { CATEGORIES, money } from "../data/menu.js";

const EMPTY_DISH = {
  name: "",
  description: "",
  price: "",
  category: "Starters",
  veg: true,
  image: "",
  available: true,
};

const ORDER_STATUSES = ["Pending", "Preparing", "Out for Delivery", "Delivered", "Cancelled"];
const RES_STATUSES = ["Pending", "Confirmed", "Completed", "Cancelled"];

export default function AdminDashboard() {
  const { isAuthenticated, isAdmin, loading: authLoading } = useAuth();
  const [tab, setTab] = useState("overview");
  const [stats, setStats] = useState(null);
  const [menu, setMenu] = useState([]);
  const [orders, setOrders] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [messages, setMessages] = useState([]);

  const [dishForm, setDishForm] = useState(EMPTY_DISH);
  const [editingId, setEditingId] = useState(null);
  const [feedback, setFeedback] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function loadAll() {
    setError("");
    try {
      const [statsRes, menuRes, ordersRes, resRes, msgRes] = await Promise.all([
        api.get("/admin/stats"),
        api.get("/menu?includeUnavailable=true"),
        api.get("/orders"),
        api.get("/reservations"),
        api.get("/contact"),
      ]);
      setStats(statsRes.data);
      setMenu(menuRes.data);
      setOrders(ordersRes.data);
      setReservations(resRes.data);
      setMessages(msgRes.data);
    } catch (err) {
      setError(getApiError(err, "Failed to load admin data."));
    }
  }

  useEffect(() => {
    if (!authLoading && isAuthenticated && isAdmin) {
      loadAll();
    }
  }, [authLoading, isAuthenticated, isAdmin]);

  if (!authLoading && (!isAuthenticated || !isAdmin)) {
    return (
      <main>
        <header className="page-head">
          <div className="wrap">
            <h1>Admin Dashboard</h1>
            <p>Administrator access is required to manage menu items, orders, and bookings.</p>
          </div>
          <Scallop />
        </header>
        <section className="wrap section">
          <div className="empty">
            <h2>Admin Access Only</h2>
            <p className="muted">Please sign in with an administrator account.</p>
            <Link className="btn btn-sun" to="/login" state={{ from: "/admin" }}>
              Sign In as Admin
            </Link>
          </div>
        </section>
      </main>
    );
  }

  const handleDishChange = (e) => {
    const { name, value, type, checked } = e.target;
    setDishForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  async function saveDish(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    setFeedback("");
    try {
      const payload = { ...dishForm, price: Number(dishForm.price) };
      if (editingId) {
        await api.put(`/menu/${editingId}`, payload);
        setFeedback(`Updated "${dishForm.name}".`);
      } else {
        await api.post("/menu", payload);
        setFeedback(`Added "${dishForm.name}" to the menu.`);
      }
      setDishForm(EMPTY_DISH);
      setEditingId(null);
      await loadAll();
    } catch (err) {
      setError(getApiError(err, "Could not save dish."));
    } finally {
      setBusy(false);
    }
  }

  function startEditDish(item) {
    setEditingId(item._id);
    setDishForm({
      name: item.name,
      description: item.description || "",
      price: item.price,
      category: item.category || "Starters",
      veg: item.veg !== false,
      image: item.image || "",
      available: item.available !== false,
    });
    setTab("menu");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function deleteDish(id, name) {
    if (!window.confirm(`Delete "${name}" from the menu?`)) return;
    try {
      await api.delete(`/menu/${id}`);
      setFeedback(`Deleted "${name}".`);
      await loadAll();
    } catch (err) {
      setError(getApiError(err, "Could not delete dish."));
    }
  }

  async function changeOrderStatus(id, status) {
    try {
      await api.put(`/orders/${id}`, { status });
      await loadAll();
    } catch (err) {
      setError(getApiError(err, "Could not update order status."));
    }
  }

  async function deleteOrder(id) {
    if (!window.confirm("Delete this order record?")) return;
    try {
      await api.delete(`/orders/${id}`);
      await loadAll();
    } catch (err) {
      setError(getApiError(err, "Could not delete order."));
    }
  }

  async function changeResStatus(id, status) {
    try {
      await api.patch(`/reservations/${id}`, { status });
      await loadAll();
    } catch (err) {
      setError(getApiError(err, "Could not update reservation."));
    }
  }

  async function deleteReservation(id) {
    if (!window.confirm("Delete this reservation?")) return;
    try {
      await api.delete(`/reservations/${id}`);
      await loadAll();
    } catch (err) {
      setError(getApiError(err, "Could not delete reservation."));
    }
  }

  async function changeMessageStatus(id, status) {
    try {
      await api.patch(`/contact/${id}`, { status });
      await loadAll();
    } catch (err) {
      setError(getApiError(err, "Could not update message."));
    }
  }

  async function deleteMessage(id) {
    if (!window.confirm("Delete this message?")) return;
    try {
      await api.delete(`/contact/${id}`);
      await loadAll();
    } catch (err) {
      setError(getApiError(err, "Could not delete message."));
    }
  }

  return (
    <main>
      <header className="page-head">
        <div className="wrap">
          <h1>Admin Dashboard</h1>
          <p>Manage dishes, customer orders, table reservations, and inbox messages.</p>
        </div>
        <Scallop />
      </header>

      <section className="wrap section">
        <div className="pills" role="tablist" aria-label="Admin sections">
          {[
            ["overview", "Overview"],
            ["menu", `Menu (${menu.length})`],
            ["orders", `Orders (${orders.length})`],
            ["reservations", `Reservations (${reservations.length})`],
            ["messages", `Messages (${messages.length})`],
          ].map(([key, label]) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={tab === key}
              className={`pill ${tab === key ? "on" : ""}`}
              onClick={() => setTab(key)}
            >
              {label}
            </button>
          ))}
        </div>

        {error && <p className="err" role="alert" style={{ marginBottom: 20 }}>{error}</p>}
        {feedback && <p className="ok-msg" role="status" style={{ marginBottom: 20 }}>{feedback}</p>}

        {tab === "overview" && (
          <div className="stat-grid">
            <div className="stat-card">
              <span className="muted">Total Revenue</span>
              <strong>{money(stats?.totalRevenue || 0)}</strong>
            </div>
            <div className="stat-card">
              <span className="muted">Total Orders</span>
              <strong>{stats?.ordersCount ?? orders.length}</strong>
              <small>{stats?.pendingOrdersCount ?? 0} active</small>
            </div>
            <div className="stat-card">
              <span className="muted">Menu Dishes</span>
              <strong>{stats?.menuCount ?? menu.length}</strong>
            </div>
            <div className="stat-card">
              <span className="muted">Reservations</span>
              <strong>{stats?.reservationsCount ?? reservations.length}</strong>
              <small>{stats?.pendingReservationsCount ?? 0} pending</small>
            </div>
            <div className="stat-card">
              <span className="muted">Registered Customers</span>
              <strong>{stats?.usersCount ?? 0}</strong>
            </div>
            <div className="stat-card">
              <span className="muted">Unread Messages</span>
              <strong>{stats?.unreadMessagesCount ?? 0}</strong>
            </div>
          </div>
        )}

        {tab === "menu" && (
          <div className="admin-split">
            <form className="form-card" onSubmit={saveDish}>
              <h3>{editingId ? "Edit Dish" : "Add New Dish"}</h3>
              <label>
                Dish Name
                <input name="name" value={dishForm.name} onChange={handleDishChange} required />
              </label>
              <div className="two-col">
                <label>
                  Price (₹)
                  <input type="number" min="1" name="price" value={dishForm.price} onChange={handleDishChange} required />
                </label>
                <label>
                  Category
                  <select name="category" value={dishForm.category} onChange={handleDishChange}>
                    {CATEGORIES.slice(1).map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </label>
              </div>
              <label>
                Description
                <textarea name="description" value={dishForm.description} onChange={handleDishChange} rows={2} />
              </label>
              <label>
                Photo URL (optional)
                <input name="image" value={dishForm.image} onChange={handleDishChange} placeholder="https://…" />
              </label>
              <div className="check-row">
                <label className="check-label">
                  <input type="checkbox" name="veg" checked={dishForm.veg} onChange={handleDishChange} />
                  Vegetarian
                </label>
                <label className="check-label">
                  <input type="checkbox" name="available" checked={dishForm.available} onChange={handleDishChange} />
                  Available
                </label>
              </div>
              <div className="actions">
                <button className="btn btn-sun" type="submit" disabled={busy}>
                  {busy ? "Saving…" : editingId ? "Update Dish" : "Add Dish"}
                </button>
                {editingId && (
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => {
                      setEditingId(null);
                      setDishForm(EMPTY_DISH);
                    }}
                  >
                    Cancel Edit
                  </button>
                )}
              </div>
            </form>

            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th>Dish</th>
                    <th>Category</th>
                    <th>Diet</th>
                    <th>Price</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {menu.map((item) => (
                    <tr key={item._id}>
                      <td>
                        <strong>{item.name}</strong>
                        {item.available === false && <span className="muted"> (Hidden)</span>}
                      </td>
                      <td>{item.category}</td>
                      <td>{item.veg === false ? "Non-Veg" : "Veg"}</td>
                      <td className="num">{money(item.price)}</td>
                      <td>
                        <div className="row-actions">
                          <button type="button" className="btn btn-outline btn-xs" onClick={() => startEditDish(item)}>
                            Edit
                          </button>
                          <button type="button" className="btn btn-danger btn-xs" onClick={() => deleteDish(item._id, item.name)}>
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === "orders" && (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Mobile</th>
                  <th>Items</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((o) => (
                  <tr key={o._id}>
                    <td>
                      <strong>{o.customerName}</strong>
                      <div className="muted" style={{ fontSize: "0.85rem" }}>{o.address}</div>
                    </td>
                    <td>{o.mobile}</td>
                    <td>
                      {Array.isArray(o.items) && o.items.length > 0
                        ? o.items.map((it) => `${it.name} × ${it.quantity}`).join(", ")
                        : `${o.foodItem} × ${o.quantity}`}
                    </td>
                    <td className="num">{money(o.totalAmount)}</td>
                    <td>
                      <select
                        className="status-select"
                        aria-label={`Order status for ${o.customerName}`}
                        value={o.status || "Pending"}
                        onChange={(e) => changeOrderStatus(o._id, e.target.value)}
                      >
                        {ORDER_STATUSES.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </td>
                    <td>
                      <button type="button" className="btn btn-danger btn-xs" onClick={() => deleteOrder(o._id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === "reservations" && (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Guest</th>
                  <th>Date & Time</th>
                  <th>Guests</th>
                  <th>Notes</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {reservations.map((r) => (
                  <tr key={r._id}>
                    <td>
                      <strong>{r.name}</strong>
                      <div className="muted" style={{ fontSize: "0.85rem" }}>{r.mobile} · {r.email}</div>
                    </td>
                    <td>{r.date} · {r.timeSlot}</td>
                    <td>{r.guests}</td>
                    <td>{r.specialRequest || "—"}</td>
                    <td>
                      <select
                        className="status-select"
                        aria-label={`Reservation status for ${r.name}`}
                        value={r.status || "Pending"}
                        onChange={(e) => changeResStatus(r._id, e.target.value)}
                      >
                        {RES_STATUSES.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </td>
                    <td>
                      <button type="button" className="btn btn-danger btn-xs" onClick={() => deleteReservation(r._id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === "messages" && (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Sender</th>
                  <th>Subject</th>
                  <th>Message</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {messages.map((m) => (
                  <tr key={m._id}>
                    <td>
                      <strong>{m.name}</strong>
                      <div className="muted" style={{ fontSize: "0.85rem" }}>{m.email}</div>
                    </td>
                    <td>{m.subject || "General Inquiry"}</td>
                    <td>{m.message}</td>
                    <td>
                      <select
                        className="status-select"
                        aria-label={`Message status from ${m.name}`}
                        value={m.status || "Unread"}
                        onChange={(e) => changeMessageStatus(m._id, e.target.value)}
                      >
                        <option value="Unread">Unread</option>
                        <option value="Read">Read</option>
                        <option value="Resolved">Resolved</option>
                      </select>
                    </td>
                    <td>
                      <button type="button" className="btn btn-danger btn-xs" onClick={() => deleteMessage(m._id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}
