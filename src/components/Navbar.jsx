import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { navLinks } from "../data/content";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useTheme } from "../context/ThemeProvider";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = () => setMobileOpen(false);

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`} role="navigation" aria-label="Main navigation">
      <div className="navbar-inner">
        <Link to="/" className="navbar-logo" aria-label="Home">
          Home<span>.</span>
        </Link>

        <ul className="navbar-links">
          {navLinks.map((link) => (
            <li key={link.label}>
              <Link
                to={link.href}
                style={{
                  color: location.pathname === link.href ? 'var(--emerald-500)' : 'var(--zinc-400)',
                  fontWeight: location.pathname === link.href ? '600' : '500'
                }}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <button onClick={toggleTheme} className="theme-toggle-btn" aria-label="Toggle theme" style={{ background: 'transparent', color: 'var(--zinc-300)', padding: '0.4rem', borderRadius: '50%', cursor: 'pointer' }}>
              {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </li>
        </ul>

        <div className="mobile-toggle" style={{ gap: '1rem', alignItems: 'center' }}>
          <button onClick={toggleTheme} aria-label="Toggle theme" style={{ background: 'transparent', color: 'var(--zinc-300)', padding: '0.4rem', cursor: 'pointer', border: 'none' }}>
            {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            style={{ background: 'transparent', color: 'var(--zinc-300)', cursor: 'pointer', border: 'none' }}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <div className={`mobile-menu ${mobileOpen ? "open" : ""}`}>
        {navLinks.map((link) => (
          <Link key={link.label} to={link.href} onClick={handleClick}>
            {link.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
