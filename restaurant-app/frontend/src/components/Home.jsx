import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/client.js";
import Veg from "./Veg.jsx";
import Scallop from "./Scallop.jsx";
import DishCard from "./DishCard.jsx";
import { useCart } from "../context/CartContext.jsx";
import { fallbackMenu } from "../data/menu.js";

// Reusable feature tile: title, text, optional link button and an illustration.
function Feature({ title, text, to, label, kind, className }) {
  return (
    <section className={`tile ${className}`}>
      <h3>{title}</h3>
      <p>{text}</p>
      {to && <Link className="btn btn-ink" to={to}>{label}</Link>}
      <Veg kind={kind} className="tile-art" />
    </section>
  );
}

const pieces = [
  { kind: "broccoli", w: "40%", x: "30%", y: "26%", r: "0deg", d: "0.15s", z: 3 },
  { kind: "tomato", w: "32%", x: "3%", y: "12%", r: "-12deg", d: "0.3s", z: 2 },
  { kind: "carrot", w: "34%", x: "62%", y: "3%", r: "18deg", d: "0.45s", z: 2 },
  { kind: "eggplant", w: "31%", x: "64%", y: "50%", r: "12deg", d: "0.6s", z: 2 },
  { kind: "corn", w: "28%", x: "6%", y: "54%", r: "-10deg", d: "0.75s", z: 2 },
  { kind: "watermelon", w: "36%", x: "32%", y: "62%", r: "3deg", d: "0.9s", z: 4 },
];

const popularNames = ["Paneer Butter Masala", "Margherita Pizza", "Chocolate Brownie"];

export default function Home() {
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [menu, setMenu] = useState(fallbackMenu);

  useEffect(() => {
    api
      .get("/menu")
      .then((res) => {
        if (Array.isArray(res.data) && res.data.length) setMenu(res.data);
      })
      .catch(() => {});
  }, []);

  const popular = popularNames
    .map((n) => menu.find((m) => m.name === n) || fallbackMenu.find((m) => m.name === n))
    .filter(Boolean);

  return (
    <main>
      <header className="hero">
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <h1>Welcome to What's Fare Fair</h1>
            <p className="lead">A local, community-driven restaurant focused on healthy food.</p>
            <div className="actions">
              <Link className="btn btn-sun" to="/menu">View Menu</Link>
              <Link className="btn btn-ghost" to="/reservations">Book a Table</Link>
              <Link className="btn btn-ghost" to="/hours">Working Hours</Link>
            </div>
            <ul className="chips">
              <li>Fair, honest prices</li>
              <li>Fresh every day</li>
              <li>Quick delivery</li>
            </ul>
          </div>

          <div className="collage" role="img" aria-label="Illustration of fresh vegetables">
            <div className="sun" />
            {pieces.map((p) => (
              <div key={p.kind} className="piece"
                style={{ "--w": p.w, "--x": p.x, "--y": p.y, "--r": p.r, "--d": p.d, zIndex: p.z }}>
                <Veg kind={p.kind} />
              </div>
            ))}
          </div>
        </div>
        <Scallop />
      </header>

      <div className="wrap features">
        <div className="tiles">
          <Feature className="tile-about" title="About Us" kind="broccoli" to="/contact" label="Contact Us"
            text="We are a local, community-driven restaurant focused on healthy food." />
          <Feature className="tile-menu" title="Our Menu" kind="carrot" to="/menu" label="View Menu"
            text="With a delicious listing, you have lots of tasty food to choose from." />
          <Feature className="tile-hours" title="Working Hours" kind="tomato" to="/hours" label="View Hours"
            text="We try to stay open so you get the food you want when you want it." />
        </div>

        <section className="popular">
          <div className="section-head">
            <h2>Popular this week</h2>
            <Link className="textlink" to="/menu">See the full menu</Link>
          </div>
          <div className="grid">
            {popular.map((item) => (
              <DishCard
                key={item._id || item.name}
                item={item}
                onAddToCart={(it) => addItem(it, 1)}
                onOrder={(it) => navigate("/order", { state: { item: it } })}
              />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
