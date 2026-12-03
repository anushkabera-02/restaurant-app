import { useEffect } from "react";
import {
  Routes,
  Route,
  Link,
  NavLink,
  useLocation
} from "react-router-dom";

import { useAuth } from "./context/AuthContext.jsx";
import { useCart } from "./context/CartContext.jsx";

import Home from "./components/Home.jsx";
import Menu from "./components/Menu.jsx";
import WorkingHours from "./components/WorkingHours.jsx";
import OrderForm from "./components/OrderForm.jsx";
import Orders from "./components/Orders.jsx";
import Cart from "./components/Cart.jsx";
import Reservations from "./components/Reservations.jsx";
import Contact from "./components/Contact.jsx";
import Login from "./components/Login.jsx";
import Register from "./components/Register.jsx";
import Profile from "./components/Profile.jsx";
import AdminDashboard from "./components/AdminDashboard.jsx";
import Veg from "./components/Veg.jsx";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  const { user, isAuthenticated, isAdmin } = useAuth();
  const { totalItems } = useCart();

  return (
    <>
      <ScrollToTop />

      <nav className="nav">
        <Link to="/" className="brand">
          <Veg kind="tomato" className="brand-icon" />
          What's Fare Fair
        </Link>

        <div className="nav-links">
          <NavLink to="/menu">Menu</NavLink>
          <NavLink to="/hours">Hours</NavLink>
          <NavLink to="/reservations">Reserve</NavLink>
          <NavLink to="/contact">Contact</NavLink>
          <NavLink to="/orders">Orders</NavLink>
          <NavLink to="/cart">
            Cart{totalItems > 0 ? ` (${totalItems})` : ""}
          </NavLink>
          {isAdmin && <NavLink to="/admin">Admin</NavLink>}
          {isAuthenticated ? (
            <NavLink to="/profile">{user.name.split(" ")[0]}</NavLink>
          ) : (
            <NavLink to="/login">Sign In</NavLink>
          )}

          <Link to="/order" className="btn btn-sun btn-sm">
            Order Now
          </Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/hours" element={<WorkingHours />} />
        <Route path="/order" element={<OrderForm />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/reservations" element={<Reservations />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>

      <footer className="footer">
        <div className="wrap footer-inner">
          <p className="footer-name">What's Fare Fair</p>
          <p>
            A local, community-driven restaurant focused on healthy food.
          </p>
        </div>
      </footer>
    </>
  );
}
