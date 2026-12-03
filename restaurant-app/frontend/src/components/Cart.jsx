import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api, { getApiError } from "../api/client.js";
import { useAuth } from "../context/AuthContext.jsx";
import { useCart } from "../context/CartContext.jsx";
import Scallop from "./Scallop.jsx";
import Veg from "./Veg.jsx";
import { money, vegInfo } from "../data/menu.js";

export default function Cart() {
  const { user } = useAuth();
  const { items, updateQuantity, removeItem, clearCart, totalAmount } = useCart();

  const [form, setForm] = useState({
    customerName: user?.name || "",
    mobile: user?.mobile || "",
    address: user?.address || "",
    notes: "",
  });
  const [placed, setPlaced] = useState(null);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (user) {
      setForm((prev) => ({
        ...prev,
        customerName: prev.customerName || user.name || "",
        mobile: prev.mobile || user.mobile || "",
        address: prev.address || user.address || "",
      }));
    }
  }, [user]);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function checkout(e) {
    e.preventDefault();
    if (items.length === 0) return;
    setSending(true);
    setError("");
    try {
      const res = await api.post("/orders", {
        ...form,
        items: items.map((it) => ({
          menuItem: it.menuItem,
          name: it.name,
          quantity: it.quantity,
        })),
      });
      setPlaced(res.data);
      clearCart();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setError(getApiError(err, "Could not place your order. Check that the backend is running."));
    } finally {
      setSending(false);
    }
  }

  return (
    <main>
      <header className="page-head">
        <div className="wrap">
          <h1>Your Cart</h1>
          <p>Review your dishes, adjust portions, and check out in one step.</p>
        </div>
        <Scallop />
      </header>

      <section className="wrap section">
        {placed ? (
          <div className="done">
            <Veg kind="bowl" className="done-art" />
            <h2>Order placed</h2>
            <p>
              Thanks, {placed.customerName}. Your order of {placed.quantity} item(s) is being prepared for {placed.address}.
            </p>
            <p className="done-total">{money(placed.totalAmount)}</p>
            <div className="actions">
              <Link className="btn btn-ink" to="/menu">Browse more dishes</Link>
              <Link className="btn btn-outline" to="/orders">View order history</Link>
            </div>
          </div>
        ) : items.length === 0 ? (
          <div className="empty">
            <h2>Your cart is empty</h2>
            <p className="muted">Add dishes from our menu to build your order.</p>
            <Link className="btn btn-sun" to="/menu">Explore Menu</Link>
          </div>
        ) : (
          <div className="order-layout">
            <div className="cart-list">
              {items.map((item) => {
                const { kind, tint } = vegInfo(item.name);
                return (
                  <div className="cart-row" key={item.name}>
                    <div className="cart-thumb" style={{ "--tint": tint }}>
                      <Veg kind={kind} title={item.name} />
                    </div>
                    <div className="cart-info">
                      <h3>{item.name}</h3>
                      <p className="muted">{money(item.price)} each</p>
                    </div>
                    <div className="stepper cart-stepper">
                      <button
                        type="button"
                        aria-label={`Decrease ${item.name}`}
                        onClick={() => updateQuantity(item.name, item.quantity - 1)}
                      >
                        −
                      </button>
                      <input type="number" readOnly value={item.quantity} aria-label={`${item.name} quantity`} />
                      <button
                        type="button"
                        aria-label={`Increase ${item.name}`}
                        onClick={() => updateQuantity(item.name, item.quantity + 1)}
                      >
                        +
                      </button>
                    </div>
                    <div className="cart-line-total">
                      <strong>{money(item.price * item.quantity)}</strong>
                      <button
                        type="button"
                        className="link-danger"
                        onClick={() => removeItem(item.name)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <aside className="ticket">
              <h3>Checkout Summary</h3>
              <p className="muted">{items.length} dish type(s)</p>
              <div className="perf" />
              <dl>
                {items.map((it) => (
                  <div key={it.name}>
                    <dt>{it.name} × {it.quantity}</dt>
                    <dd>{money(it.price * it.quantity)}</dd>
                  </div>
                ))}
              </dl>
              <div className="total" style={{ marginBottom: 20 }}>
                <span>Total Amount</span>
                <strong>{money(totalAmount)}</strong>
              </div>

              <form className="checkout-fields" onSubmit={checkout}>
                <label>
                  Customer Name
                  <input name="customerName" value={form.customerName} onChange={change} required />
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
                <label>
                  Delivery Address
                  <textarea name="address" value={form.address} onChange={change} rows={2} required />
                </label>
                <label>
                  Cooking Notes (optional)
                  <input name="notes" value={form.notes} onChange={change} placeholder="Less spicy, extra napkins…" />
                </label>
                {error && <p className="err" role="alert">{error}</p>}
                <button className="btn btn-sun btn-lg" type="submit" disabled={sending}>
                  {sending ? "Placing Order…" : `Place Order (${money(totalAmount)})`}
                </button>
              </form>
            </aside>
          </div>
        )}
      </section>
    </main>
  );
}
