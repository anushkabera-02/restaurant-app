import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Scallop from "./Scallop.jsx";
import { money } from "../data/menu.js";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/api/orders").then((r) => r.json()).then(setOrders)
      .catch(() => setError("We couldn't reach the backend. Start it with “npm start” in the backend folder, then refresh."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main>
      <header className="page-head">
        <div className="wrap">
          <h1>Customer Orders</h1>
          <p>{orders.length > 0 ? `${orders.length} order${orders.length > 1 ? "s" : ""} saved in restaurantDB.` : "Every order saved in restaurantDB appears here."}</p>
        </div>
        <Scallop />
      </header>

      <section className="wrap section">
        {loading && <p className="muted">Loading orders…</p>}
        {error && <p className="err" role="alert">{error}</p>}
        {!loading && !error && orders.length === 0 && (
          <div className="empty">
            <h2>No orders yet</h2>
            <p className="muted">Place the first one from the menu.</p>
            <Link className="btn btn-ink" to="/menu">Browse the menu</Link>
          </div>
        )}
        {orders.length > 0 && (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr><th>Customer</th><th>Mobile</th><th>Item</th><th>Qty</th><th>Total</th><th>Address</th></tr>
              </thead>
              <tbody>
                {orders.map((o) => (
                  <tr key={o._id}>
                    <td>{o.customerName}</td><td>{o.mobile}</td><td>{o.foodItem}</td>
                    <td>{o.quantity}</td><td className="num">{money(o.totalAmount)}</td><td>{o.address}</td>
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
