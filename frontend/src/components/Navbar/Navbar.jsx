import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import "./Navbar.css";


const links = [
  { to: "/", label: "صفحه اصلی" },
  { to: "/news", label: "اخبار" },
  { to: "/events", label: "رویدادها" },
  { to: "/members", label: "اعضا" },
  { to: "/about", label: "درباره ما" },
];


function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="navbar">
      <nav className="navbar-inner">
        <Link to="/" className="navbar-brand">
          انجمن علمی کامپیوتر
        </Link>

        <button
          type="button"
          className="navbar-toggle"
          aria-label="باز و بسته کردن منو"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>

        <ul className={open ? "navbar-links open" : "navbar-links"}>
          {links.map((link) => (
            <li key={link.to}>
              <NavLink to={link.to} end={link.to === "/"} onClick={() => setOpen(false)}>
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;