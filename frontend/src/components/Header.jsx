
import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { MapPin, Menu as MenuIcon, X } from "lucide-react";
import "../styles/header.css";
import { useAuth } from "../context/AuthContext.jsx";

export default function Header() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    setOpen(false);
    navigate("/login");
  };

  return (
    <header className="header">
      <div className="wrap nav">
        <Link to="/" className="brand">
          <b>M</b>
          <span>
            MOMOS<span className="red">HOUSE</span>
            <small>GOOD FOOD. GOOD MOOD.</small>
          </span>
        </Link>

        <button className="mobile" onClick={() => setOpen(!open)}>
          {open ? <X /> : <MenuIcon />}
        </button>

        <nav className={open ? "links show" : "links"}>
          {[
            ["Home", "/"],
            ["Menu", "/menu"],
            ["Our Story", "/about"],
            ["Outlets", "/outlets"],
            ["Contact", "/contact"],
          ].map(([n, p]) => (
            <NavLink
              end={p === "/"}
              to={p}
              onClick={() => setOpen(false)}
              key={p}
            >
              {n}
            </NavLink>
          ))}

          <Link className="btn small" to="/outlets" onClick={() => setOpen(false)}>
            <MapPin size={15} /> Find an outlet
          </Link>

          {!user ? (
            <>
              <Link to="/login" onClick={() => setOpen(false)}>
                Login
              </Link>

              <Link to="/register" onClick={() => setOpen(false)}>
                Register
              </Link>
            </>
          ) : (
            <>
              {user.role === "admin" && (
                <Link to="/admin" onClick={() => setOpen(false)}>
                  Dashboard
                </Link>
              )}

              <span>Hi, {user.name}</span>

              <button onClick={handleLogout}>
                Logout
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
