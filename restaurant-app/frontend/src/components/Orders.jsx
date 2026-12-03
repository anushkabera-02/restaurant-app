import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api, { getApiError } from "../api/client.js";
import { useAuth } from "../context/AuthContext.jsx";
import Scallop from "./Scallop.jsx";
import { money } from "../data/menu.js";

function formatOrderItems(o) {
  if (Array.isArray(o.items) && o.items.length > 0) {
    return o.items.map((it) => `${it.name} × ${it.quantity}`).join(", ");
  }
  return `${o.foodItem} × ${o.quantity}`;
}

export default function Orders() {
  const { isAuthenticated, isAdmin, loading: authLoading } = useAuth();
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (authLoading) return;
    if (!isAuthenticated) {
      setLoading(false);
      return;
    }
    setLoading(true);
    api
      .get("/orders/my")
      .then((res) => setOrders(res.data))
      .catch((err) => setError(getApiError(err, "Could not load your order history.")))
      .finally(() => setLoading(false));
  }, [isAuthenticated, authLoading]);

  return (
    <main>
      <header className="page-head">
        <div className="wrap">
          <h1>Order History</h1>
          <p>
            {isAuthenticated
              ? orders.length > 0
                ? `${orders.length} order${orders.length > 1 ? "s" : ""} placed on your account.`
                : "Your completed and active orders appear here."
              : "Sign in to view your past orders and live delivery status."}
          </p>
        </div>
        <Scallop />
      </header>

      <section className="wrap section">
        {!authLoading && !isAuthenticated && (
          <div className="empty">
            <h2>Sign in to view your orders</h2>
            <p className="muted">Track order status and reorder your favourite dishes anytime.</p>
            <div className="actions">
              <Link className="btn btn-sun" to="/login">Sign In</Link>
              <Link className="btn btn-outline" to="/menu">Browse Menu</Link>
            </div>
          </div>
        )}

        {loading && <p className="muted">Loading orders…</p>}
        {error && <p className="err" role="alert">{error}</p>}

        {isAuthenticated && !loading && !error && orders.length === 0 && (
          <div className="empty">
            <h2>No orders yet</h2>
            <p className="muted">Place your first order from the menu.</p>
            <Link className="btn btn-ink" to="/menu">Browse the menu</Link>
          </div>
        )}

        {isAuthenticated && orders.length > 0 && (
          <>
            {isAdmin && (
              <p className="muted" style={{ marginBottom: 16 }}>
                Admin tip: manage all customer orders and statuses in the <Link className="textlink" to="/admin">Admin Dashboard</Link>.
              </p>
            )}
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Items</th>
                    <th>Status</th>
                    <th>Total</th>
                    <th>Delivery Address</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((o) => (
                    <tr key={o._id}>
                      <td>{new Date(o.createdAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}</td>
                      <td>{formatOrderItems(o)}</td>
                      <td>
                        <span className={`badge badge-${(o.status || "Pending").toLowerCase().replace(/\s+/g, "-")}`}>
                          {o.status || "Pending"}
                        </span>
                      </td>
                      <td className="num">{money(o.totalAmount)}</td>
                      <td>{o.address}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </section>
    </main>
  );
}
