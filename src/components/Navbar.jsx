import React, { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      const navbar = document.getElementById("navbar");
      if (navbar) {
        if (window.scrollY > 50) {
          navbar.classList.add("scrolled");
        } else {
          navbar.classList.remove("scrolled");
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  async function handleLogout() {
    try {
      await logout();
      navigate("/login");
    } catch (err) {
      console.error("Failed to log out", err);
    }
  }

  return (
    <header className="navbar" id="navbar">
      <div className="container navbar__inner">
        <a onClick={(e) => { e.preventDefault(); navigate('/'); }} className="navbar__logo" style={{ cursor: 'pointer' }}>
          <img src="/logo.png" alt="Foodbox Ostro" style={{ height: '90px', objectFit: 'contain' }} />
        </a>

        <nav className={`navbar__nav ${menuOpen ? "active" : ""}`} id="navMenu">
          <a onClick={(e) => { e.preventDefault(); navigate('/'); }} className="navbar__link" style={{ cursor: 'pointer' }}>
            Home
          </a>
          <a onClick={(e) => { e.preventDefault(); navigate('/menu'); }} className="navbar__link" style={{ cursor: 'pointer' }}>
            Menu
          </a>
          <a href="/#popular" className="navbar__link">
            Categories
          </a>
          <a href="/#how-it-works" className="navbar__link">
            Offers
          </a>
          {currentUser && (
            <a
              onClick={(e) => { e.preventDefault(); navigate('/admin/dashboard'); }}
              className="navbar__link"
              style={{ cursor: 'pointer', color: 'var(--accent-primary)' }}
            >
              Dashboard
            </a>
          )}
        </nav>

        <div className="navbar__actions">
          {currentUser ? (
            <div
              className="user-profile"
              style={{ display: "flex", alignItems: "center", gap: "1rem" }}
            >
              <span
                className="user-email"
                style={{
                  color: "#fff",
                  fontSize: "14px",
                  opacity: 0.8,
                  display: "none",
                }}
              >
                {currentUser.email}
              </span>
              <button
                className="btn btn--sm btn--outline"
                style={{ padding: "0.4rem 0.8rem", fontSize: "12px" }}
                onClick={handleLogout}
              >
                Log Out
              </button>
            </div>
          ) : (
            <button
              className="navbar__icon-btn"
              aria-label="User account"
              onClick={() => navigate("/login")}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                width="22"
                height="22"
              >
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21v-1a6 6 0 0 1 12 0v1" />
              </svg>
            </button>
          )}

          {/* Cart Icon */}
          <button
            className="navbar__icon-btn navbar__cart"
            aria-label="Shopping cart"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              width="22"
              height="22"
            >
              <path d="M6 6h15l-1.5 9H7.5z" />
              <circle cx="9" cy="20" r="1.5" />
              <circle cx="18" cy="20" r="1.5" />
            </svg>
            <span className="navbar__cart-badge" id="cartBadge">
              0
            </span>
          </button>
          {/* Hamburger */}
          <button
            className={`navbar__hamburger ${menuOpen ? "active" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  );
}
