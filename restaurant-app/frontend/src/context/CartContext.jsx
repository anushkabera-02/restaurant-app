import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext(null);
const STORAGE_KEY = "wff_cart";

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const addItem = (dish, qty = 1) => {
    setItems((prev) => {
      const existing = prev.find((it) => it.name === dish.name);
      if (existing) {
        return prev.map((it) =>
          it.name === dish.name ? { ...it, quantity: it.quantity + qty } : it
        );
      }
      return [
        ...prev,
        {
          menuItem: dish._id && dish._id.length === 24 ? dish._id : undefined,
          name: dish.name,
          price: dish.price,
          category: dish.category,
          veg: dish.veg,
          image: dish.image,
          quantity: qty,
        },
      ];
    });
  };

  const updateQuantity = (name, quantity) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((it) => it.name !== name));
      return;
    }
    setItems((prev) =>
      prev.map((it) => (it.name === name ? { ...it, quantity } : it))
    );
  };

  const removeItem = (name) => {
    setItems((prev) => prev.filter((it) => it.name !== name));
  };

  const clearCart = () => setItems([]);

  const totalItems = items.reduce((sum, it) => sum + it.quantity, 0);
  const totalAmount = items.reduce((sum, it) => sum + it.price * it.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
        totalItems,
        totalAmount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
