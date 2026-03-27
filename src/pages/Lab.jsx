import React, { useState, useEffect } from "react";
import { githubProjects, hackathonTrophies, gitLogs } from "../data/content";
import { Code, Terminal, Layers } from "lucide-react";
import { motion } from "framer-motion";

export default function Lab() {
  const [filter, setFilter] = useState("All");
  const categories = ["All", "IoT/Hardware", "Full-Stack", "Hackathon", "Research"];

  const [logIndex, setLogIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setLogIndex((prev) => (prev + 1) % gitLogs.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const filteredProjects = githubProjects.filter((p) => filter === "All" || p.category === filter);

  return (
    <div className="container" style={{ paddingTop: "2rem" }}>

      {/* Code Terminal Widget */}
      <section style={{ marginBottom: "4rem" }}>
        <div style={{ background: "var(--zinc-950)", borderRadius: "var(--border-radius)", border: "1px solid var(--zinc-800)", overflow: "hidden", fontFamily: "var(--font-mono)" }}>
          <div style={{ padding: "0.5rem 1rem", borderBottom: "1px solid var(--zinc-800)", display: "flex", gap: "0.5rem", alignItems: "center" }}>
            <div style={{ width: "12px", height: "12px", borderRadius: "50%", background: "var(--red-500)" }} />
            <div style={{ width: "12px", height: "12px", borderRadius: "50%", background: "var(--amber-500)" }} />
            <div style={{ width: "12px", height: "12px", borderRadius: "50%", background: "var(--emerald-500)" }} />
            <span style={{ marginLeft: "1rem", color: "var(--zinc-400)", fontSize: "0.75rem" }}><Terminal size={14} style={{ display: "inline", verticalAlign: "middle", marginRight: "0.5rem" }} /> prajjwallive/terminal</span>
          </div>
          <div style={{ padding: "1.5rem", color: "var(--emerald-400)", fontSize: "0.85rem", minHeight: "120px" }}>
            {gitLogs.slice(0, logIndex + 1).map((log, i) => (
              <div key={i} style={{ marginBottom: "0.25rem", color: i === 0 ? "var(--zinc-300)" : "inherit" }}>
                {log}
              </div>
            ))}
            <span style={{ animation: "pulse 1s infinite" }}>_</span>
          </div>
        </div>
      </section>

      {/* The Repository */}
      <section style={{ marginBottom: "5rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "2rem", flexWrap: "wrap", gap: "1rem" }}>
          <div>
            <h2 className="section-title" style={{ fontSize: "2rem" }}>The Repository</h2>
            <p className="section-subtitle">Real-world applications, IoT architectures, and Hackathon-driven scaling.</p>
          </div>
          <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
            {categories.map(c => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                style={{
                  background: filter === c ? "var(--emerald-500)" : "transparent",
                  color: filter === c ? "var(--zinc-950)" : "var(--zinc-400)",
                  border: `1px solid ${filter === c ? "var(--emerald-500)" : "var(--zinc-700)"}`,
                  padding: "0.4rem 1rem",
                  borderRadius: "100px",
                  fontSize: "0.8rem",
                  fontWeight: "600",
                  cursor: "pointer",
                  transition: "var(--transition-fast)"
                }}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="bento-grid">
          {filteredProjects.map((p, i) => {
            const Icon = p.icon;

            // Apply a "3D" stylistic hook to CanSat specifically
            const isCanSat = p.id === "cansat";

            return (
              <motion.article
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                key={p.id}
                className={`bento-card ${isCanSat ? "size-large" : "size-medium"}`}
                style={{
                  backgroundImage: `linear-gradient(to bottom, rgba(9, 9, 11, 0.4), var(--zinc-900)), url(${p.image})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  perspective: isCanSat ? "1000px" : "none"
                }}
              >
                <div style={{ transform: isCanSat ? "translateZ(30px)" : "none", flex: 1, display: "flex", flexDirection: "column" }}>
                  <div className="bento-card-header">
                    <div className="bento-icon-wrap emerald" style={{ background: "rgba(9, 9, 11, 0.8)" }}>
                      <Icon size={22} />
                    </div>
                    <span className="bento-tag" style={{ background: "rgba(9, 9, 11, 0.8)", backdropFilter: "blur(4px)" }}>{p.category}</span>
                  </div>

                  <div className="bento-card-body" style={{ marginTop: "auto", background: "rgba(9, 9, 11, 0.85)", padding: "1.5rem", borderRadius: "var(--border-radius)", backdropFilter: "blur(8px)", border: "1px solid var(--zinc-800)" }}>
                    <h3 className="bento-card-title">{p.title}</h3>
                    <p className="bento-card-subtitle" style={{ color: "var(--emerald-500)" }}>{p.tagline}</p>
                    <p className="bento-card-desc" style={{ marginBottom: "1rem", whiteSpace: "pre-line" }}>{p.description}</p>

                    <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "1.5rem" }}>
                      {p.tech.map(t => (
                        <span key={t} style={{ fontSize: "0.7rem", fontFamily: "var(--font-mono)", color: "var(--zinc-300)", padding: "0.2rem 0.5rem", background: "var(--zinc-800)", borderRadius: "4px" }}>
                          {t}
                        </span>
                      ))}
                    </div>

                    <a href={p.repo} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ padding: "0.6rem 1.25rem", width: "fit-content" }}>
                      <Code size={16} /> View Source
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* Trophy Room Horizontal Slider */}
      <section style={{ marginBottom: "5rem" }}>
        <div style={{ marginBottom: "2rem" }}>
          <div className="section-label" style={{ fontFamily: "var(--font-mono)", color: "var(--emerald-500)", border: "1px solid rgba(16,185,129,0.2)", padding: "0.25rem 0.75rem", borderRadius: "100px", display: "inline-flex", alignItems: "center", gap: "0.5rem", fontSize: "0.8rem", marginBottom: "1rem" }}>
            <Layers size={14} /> Competitive Validation
          </div>
          <h2 className="section-title">The Hackathon Trophy Room</h2>
        </div>

        <div style={{ display: "flex", gap: "1.5rem", overflowX: "auto", paddingBottom: "1.5rem", snapType: "x mandatory" }}>
          {hackathonTrophies.map((trophy) => (
            <div key={trophy.version} style={{ minWidth: "320px", background: "var(--zinc-900)", border: "1px solid var(--zinc-800)", borderRadius: "var(--border-radius)", padding: "2rem", snapAlign: "start", position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: "-20px", right: "-20px", fontSize: "8rem", fontWeight: "900", color: "var(--zinc-800)", opacity: 0.3, lineHeight: 1 }}>
                {trophy.version}
              </div>
              <div style={{ position: "relative", zIndex: 1 }}>
                <div style={{ fontSize: "1.25rem", fontWeight: "700", color: "var(--zinc-50)", marginBottom: "0.5rem" }}>{trophy.title}</div>
                <div style={{ color: "var(--emerald-500)", fontFamily: "var(--font-mono)", fontSize: "0.85rem", marginBottom: "1.5rem" }}>{trophy.project} // {trophy.year}</div>

                <a href={trophy.repo} target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ padding: "0.5rem 1rem", fontSize: "0.8rem" }}>
                  <Code size={14} /> Repo Snapshot
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
