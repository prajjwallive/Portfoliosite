import React from "react";
import { Link } from "react-router-dom";
import { profileData, navLinks } from "../data/content";
import { Github, Linkedin, Instagram, Code, Mail } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer" role="contentinfo">
      {/* Computer Engineer Styled Background Grid */}
      <div style={{ position: "absolute", inset: 0, opacity: 0.03, pointerEvents: "none", backgroundImage: "linear-gradient(var(--emerald-500) 1px, transparent 1px), linear-gradient(90deg, var(--emerald-500) 1px, transparent 1px)", backgroundSize: "40px 40px", zIndex: 0 }} />

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "3rem", marginBottom: "4rem" }}>

          <div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "1.2rem", fontWeight: "700", color: "var(--zinc-50)", marginBottom: "1rem" }}>
              Home<span style={{ color: "var(--emerald-500)" }}>.</span><span style={{ animation: "pulse 1.5s infinite", color: "var(--emerald-500)" }}>_</span>
            </div>
            <p style={{ fontSize: "0.85rem", color: "var(--zinc-400)", lineHeight: "1.6", marginBottom: "1.5rem" }}>
              Engineering resilient systems at the hardware-software intersection. Dedicated to high-performance architecture and human-centric leadership.
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.8rem", color: "var(--zinc-500)", fontFamily: "var(--font-mono)" }}>
              <Code size={14} style={{ color: "var(--emerald-500)" }} /> Registered NEC Engineer
            </div>
          </div>

          <div>
            <h3 style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--zinc-200)", marginBottom: "1.5rem", fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.05em" }}>Directory</h3>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "1rem" }}>
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.href} style={{ color: "var(--zinc-400)", fontSize: "0.85rem", textDecoration: "none", transition: "color 0.2s ease" }} onMouseOver={(e) => e.target.style.color = "var(--zinc-50)"} onMouseOut={(e) => e.target.style.color = "var(--zinc-400)"}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--zinc-200)", marginBottom: "1.5rem", fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.05em" }}>Network</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <a href={profileData.socials.github} target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: "0.75rem", color: "var(--zinc-400)", fontSize: "0.85rem", transition: "color 0.2s ease" }} onMouseOver={(e) => e.target.style.color = "var(--zinc-50)"} onMouseOut={(e) => e.target.style.color = "var(--zinc-400)"}>
                <Github size={16} /> GitHub
              </a>
              <a href={profileData.socials.linkedin} target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: "0.75rem", color: "var(--zinc-400)", fontSize: "0.85rem", transition: "color 0.2s ease" }} onMouseOver={(e) => e.target.style.color = "var(--zinc-50)"} onMouseOut={(e) => e.target.style.color = "var(--zinc-400)"}>
                <Linkedin size={16} /> LinkedIn
              </a>
              <a href={`mailto:${profileData.email}`} style={{ display: "flex", alignItems: "center", gap: "0.75rem", color: "var(--zinc-400)", fontSize: "0.85rem", transition: "color 0.2s ease" }} onMouseOver={(e) => e.target.style.color = "var(--zinc-50)"} onMouseOut={(e) => e.target.style.color = "var(--zinc-400)"}>
                <Mail size={16} /> Contact Priority
              </a>
            </div>
          </div>

        </div>

        <div className="footer-inner" style={{ paddingTop: "2rem", borderTop: "1px solid var(--zinc-800)" }}>
          <p className="footer-text">
            © {year} <span>Prajjwal Adhikari</span>. All telemetry verified.
          </p>
          <p className="footer-text" style={{ display: "flex", gap: "1rem" }}>
            <a href={profileData.links.publication} style={{ color: "var(--zinc-500)", textDecoration: "underline" }}>Publications</a>
            <a href={profileData.links.necRegistry} style={{ color: "var(--zinc-500)", textDecoration: "underline" }}>NEC Registry</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
