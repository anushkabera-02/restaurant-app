import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DishCard from "./DishCard.jsx";
import Scallop from "./Scallop.jsx";
import { fallbackMenu, CATEGORIES } from "../data/menu.js";

export default function Menu() {
  const [items, setItems] = useState(fallbackMenu);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("All");
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5000/api/menu")
      .then((r) => r.json())
      .then((data) => data.length && setItems(data))
      .catch(() => {}) // backend offline: keep the built-in menu
      .finally(() => setLoading(false));
  }, []);

  const shown = category === "All" ? items : items.filter((i) => (i.category || "Starters") === category);

  return (
    <main>
      <header className="page-head">
        <div className="wrap">
          <h1>Our Menu</h1>
          <p>Fresh dishes made to order. Prices are in rupees and include taxes.</p>
        </div>
        <Scallop />
      </header>

      <section className="wrap section">
        <div className="pills" role="group" aria-label="Filter by category">
          {CATEGORIES.map((c) => (
            <button key={c} type="button" className={`pill ${c === category ? "on" : ""}`}
              aria-pressed={c === category} onClick={() => setCategory(c)}>
              {c}
            </button>
          ))}
        </div>

        {loading && <p className="muted">Loading menu…</p>}
        <div className="grid">
          {shown.map((item) => (
            <DishCard key={item._id} item={item} onOrder={(it) => navigate("/order", { state: { item: it } })} />
          ))}
        </div>
      </section>
    </main>
  );
}
