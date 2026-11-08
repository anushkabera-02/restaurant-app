import { useEffect, useState } from "react";
import { useLocation, Link } from "react-router-dom";
import Veg from "./Veg.jsx";
import Scallop from "./Scallop.jsx";
import { fallbackMenu, vegInfo, money, CATEGORIES } from "../data/menu.js";

const blank = { customerName: "", mobile: "", quantity: 1, address: "" };

export default function OrderForm() {
  const { state } = useLocation();
  const [menu, setMenu] = useState(fallbackMenu);
  const [form, setForm] = useState({ ...blank, foodItem: state?.item?.name || fallbackMenu[0].name });
  const [message, setMessage] = useState(null); // error text
  const [placed, setPlaced] = useState(null);   // saved order
  const [sending, setSending] = useState(false);

  useEffect(() => {
    fetch("http://localhost:5000/api/menu").then((r) => r.json())
      .then((d) => d.length && setMenu(d)).catch(() => {});
  }, []);

  const selected = menu.find((m) => m.name === form.foodItem) || menu[0];
  const qty = Math.max(1, Number(form.quantity) || 1);
  const total = selected.price * qty; // Total Amount = Price x Quantity
  const { kind, tint } = vegInfo(selected.name);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const step = (n) => setForm({ ...form, quantity: Math.max(1, qty + n) });

  async function submit(e) {
    e.preventDefault();
    setSending(true);
    setMessage(null);
    try {
      const res = await fetch("http://localhost:5000/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, quantity: qty }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setPlaced(data);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setMessage(`We couldn't place your order. Check that the backend is running on port 5000. (${err.message})`);
    } finally {
      setSending(false);
    }
  }

  function again() {
    setPlaced(null);
    setForm({ ...blank, foodItem: form.foodItem });
  }

  return (
    <main>
      <header className="page-head">
        <div className="wrap">
          <h1>Place Your Order</h1>
          <p>Tell us what you'd like and where to bring it.</p>
        </div>
        <Scallop />
      </header>

      <section className="wrap section">
        {placed ? (
          <div className="done">
            <Veg kind={vegInfo(placed.foodItem).kind} className="done-art" />
            <h2>Order placed</h2>
            <p>
              Thanks, {placed.customerName}. {placed.quantity} × {placed.foodItem} is on its way to {placed.address}.
            </p>
            <p className="done-total">{money(placed.totalAmount)}</p>
            <div className="actions">
              <button className="btn btn-ink" onClick={again}>Order something else</button>
              <Link className="btn btn-outline" to="/orders">View all orders</Link>
            </div>
          </div>
        ) : (
          <div className="order-layout">
            <form className="form-card" onSubmit={submit}>
              <label>Customer Name
                <input name="customerName" value={form.customerName} onChange={change} autoComplete="name" required />
              </label>
              <label>Mobile Number
                <input name="mobile" value={form.mobile} onChange={change} pattern="[0-9]{10}" inputMode="numeric"
                  maxLength={10} title="Enter a 10 digit mobile number" autoComplete="tel" required />
              </label>
              <label>Food Item
                <select name="foodItem" value={form.foodItem} onChange={change}>
                  {CATEGORIES.slice(1).map((c) => (
                    <optgroup key={c} label={c}>
                      {menu.filter((m) => (m.category || "Starters") === c).map((m) => <option key={m.name}>{m.name}</option>)}
                    </optgroup>
                  ))}
                </select>
              </label>
              <label>Quantity
                <div className="stepper">
                  <button type="button" onClick={() => step(-1)} aria-label="Decrease quantity">−</button>
                  <input type="number" min="1" name="quantity" value={form.quantity} onChange={change} required />
                  <button type="button" onClick={() => step(1)} aria-label="Increase quantity">+</button>
                </div>
              </label>
              <label>Delivery Address
                <textarea name="address" value={form.address} onChange={change} rows={3} autoComplete="street-address" required />
              </label>
              {message && <p className="err" role="alert">{message}</p>}
              <button className="btn btn-sun btn-lg" type="submit" disabled={sending}>
                {sending ? "Placing order…" : "Place Order"}
              </button>
            </form>

            <aside className="ticket" style={{ "--tint": tint }}>
              <div className="ticket-art"><Veg kind={kind} title={selected.name} /></div>
              <h3>{selected.name}</h3>
              <p className="muted">{selected.description}</p>
              <div className="perf" />
              <dl>
                <div><dt>Price</dt><dd>{money(selected.price)}</dd></div>
                <div><dt>Quantity</dt><dd>× {qty}</dd></div>
              </dl>
              <div className="total">
                <span>Total Amount</span>
                <strong>{money(total)}</strong>
              </div>
            </aside>
          </div>
        )}
      </section>
    </main>
  );
}
