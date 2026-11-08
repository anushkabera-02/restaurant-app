import { useEffect } from "react";
import {
  Routes,
  Route,
  Link,
  NavLink,
  useLocation
} from "react-router-dom";

import Home from "./components/Home.jsx";
import Menu from "./components/Menu.jsx";
import WorkingHours from "./components/WorkingHours.jsx";
import OrderForm from "./components/OrderForm.jsx";
import Orders from "./components/Orders.jsx";
import Veg from "./components/Veg.jsx";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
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
          <NavLink to="/orders">Orders</NavLink>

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
