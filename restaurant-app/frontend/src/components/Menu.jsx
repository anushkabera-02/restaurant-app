import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/client.js";
import DishCard from "./DishCard.jsx";
import Scallop from "./Scallop.jsx";
import { useCart } from "../context/CartContext.jsx";
import { fallbackMenu, CATEGORIES } from "../data/menu.js";

export default function Menu() {
  const [items, setItems] = useState(fallbackMenu);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [diet, setDiet] = useState("all"); // all | veg | nonveg
  const navigate = useNavigate();
  const { addItem } = useCart();

  useEffect(() => {
    api
      .get("/menu")
      .then((res) => {
        if (Array.isArray(res.data) && res.data.length) {
          setItems(res.data);
        }
      })
      .catch(() => {}) // backend offline: keep built-in fallback menu
      .finally(() => setLoading(false));
  }, []);

  const shown = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      const catMatch = category === "All" || (item.category || "Starters") === category;
      const dietMatch =
        diet === "all" ||
        (diet === "veg" && item.veg !== false) ||
        (diet === "nonveg" && item.veg === false);
      const searchMatch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        (item.description || "").toLowerCase().includes(q) ||
        (item.category || "").toLowerCase().includes(q);
      return catMatch && dietMatch && searchMatch;
    });
  }, [items, category, diet, search]);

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
        <div className="menu-controls">
          <div className="search-wrap">
            <input
              type="search"
              className="search-input"
              placeholder="Search dishes, ingredients, or categories…"
              aria-label="Search dishes"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="diet-pills" role="group" aria-label="Filter by diet">
            <button
              type="button"
              className={`pill ${diet === "all" ? "on" : ""}`}
              onClick={() => setDiet("all")}
            >
              All Diets
            </button>
            <button
              type="button"
              className={`pill ${diet === "veg" ? "on" : ""}`}
              onClick={() => setDiet("veg")}
            >
              Veg Only
            </button>
            <button
              type="button"
              className={`pill ${diet === "nonveg" ? "on" : ""}`}
              onClick={() => setDiet("nonveg")}
            >
              Non-Veg
            </button>
          </div>
        </div>

        <div className="pills" role="group" aria-label="Filter by category">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              className={`pill ${c === category ? "on" : ""}`}
              aria-pressed={c === category}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>

        {loading && <p className="muted">Loading menu…</p>}

        {shown.length === 0 ? (
          <div className="empty">
            <h2>No matching dishes</h2>
            <p className="muted">Try clearing your search or choosing another category.</p>
            <button
              type="button"
              className="btn btn-ink"
              onClick={() => {
                setSearch("");
                setCategory("All");
                setDiet("all");
              }}
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid">
            {shown.map((item) => (
              <DishCard
                key={item._id || item.name}
                item={item}
                onAddToCart={(it) => addItem(it, 1)}
                onOrder={(it) => navigate("/order", { state: { item: it } })}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
