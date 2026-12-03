import { useState } from "react";
import Veg from "./Veg.jsx";
import { vegInfo, money, slug } from "../data/menu.js";

// One dish card. The picture comes from item.image (a link) or from /images/<dish-name>.jpg.
// If neither loads, the drawn illustration is shown instead.
export default function DishCard({ item, onOrder, onAddToCart }) {
  const { kind, tint } = vegInfo(item.name);
  const [hasPhoto, setHasPhoto] = useState(true);
  const [added, setAdded] = useState(false);
  const photo = item.image || `/images/${slug(item.name)}.jpg`;

  const handleAdd = () => {
    if (!onAddToCart) return;
    onAddToCart(item);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <article className="card">
      <div className="card-art" style={{ "--tint": tint }}>
        <Veg kind={kind} title={item.name} />
        {hasPhoto && (
          <img
            className="card-photo"
            src={photo}
            alt={item.name}
            loading="lazy"
            onError={() => setHasPhoto(false)}
          />
        )}
        <div className="tags">
          <span>{item.category || "Starters"}</span>
          <span className={item.veg === false ? "tag-nonveg" : "tag-veg"}>
            {item.veg === false ? "Non-Veg" : "Veg"}
          </span>
        </div>
      </div>
      <div className="card-body">
        <div className="card-title">
          <h3>{item.name}</h3>
          <strong className="price">{money(item.price)}</strong>
        </div>
        <p className="muted">{item.description}</p>
        <div className="card-foot">
          <small>
            Price per portion
            <br />
            {money(item.price)} (incl. taxes)
          </small>
          <div className="card-actions">
            {onAddToCart && (
              <button
                type="button"
                className="btn btn-sun btn-sm"
                onClick={handleAdd}
              >
                {added ? "Added!" : "+ Cart"}
              </button>
            )}
            <button
              type="button"
              className="btn btn-ink btn-sm"
              onClick={() => onOrder(item)}
            >
              Order Now
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
