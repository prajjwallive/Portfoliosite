import React, { useEffect, useRef, useState } from "react";
import { signalSkills } from "../data/content";
import { Activity } from "lucide-react";

export default function SignalSkills() {
  const ref = useRef(null);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            if (!animated) setAnimated(true);
          }
        });
      },
      { threshold: 0.15 }
    );
    const els = ref.current?.querySelectorAll(".reveal");
    els?.forEach((el) => observer.observe(el));
    return () => els?.forEach((el) => observer.unobserve(el));
  }, [animated]);

  return (
    <section className="section" id="skills" ref={ref} aria-label="Skills">
      <div className="container">
        <div className="reveal">
          <div className="section-label" style={{ fontFamily: "var(--font-mono)", color: "var(--emerald-500)", border: "1px solid rgba(16,185,129,0.2)", padding: "0.25rem 0.75rem", borderRadius: "100px", display: "inline-flex", alignItems: "center", gap: "0.5rem", fontSize: "0.8rem", marginBottom: "1rem" }}>
            <Activity size={14} /> Proficiency Levels
          </div>
          <h2 className="section-title">Signal Strength Matrix</h2>
          <p className="section-subtitle" style={{ marginBottom: "2.5rem" }}>
            Technical depth quantified through "signal" bar visualizations for high-impact tech stacks.
          </p>
        </div>

        <div className="skills-grid" style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "1.5rem"
        }}>
          {signalSkills.map((skill, catIdx) => (
            <div
              key={skill.category}
              className="skills-category reveal"
              style={{ transitionDelay: `${catIdx * 0.1}s`, padding: "1.75rem", background: "var(--zinc-900)", border: "1px solid var(--zinc-800)", borderRadius: "var(--border-radius)", display: "flex", flexDirection: "column" }}
            >
              <h3 className="skills-category-title" style={{ fontFamily: "var(--font-mono)", fontSize: "0.85rem", color: "var(--zinc-200)", marginBottom: "0.5rem" }}>{skill.category}</h3>
              <p style={{ fontSize: "0.85rem", color: "var(--zinc-400)", marginBottom: "1.5rem", lineHeight: "1.6", flex: 1 }}>{skill.description}</p>
              
              <div style={{ display: "flex", gap: "0.5rem", height: "30px", alignItems: "flex-end", marginTop: "auto" }}>
                {[1, 2, 3, 4, 5].map((level) => {
                  const isActive = animated && level <= skill.strength;
                  return (
                    <div
                      key={level}
                      style={{
                        width: "12%",
                        height: `${20 + (level - 1) * 20}%`,
                        background: isActive ? "var(--emerald-500)" : "var(--zinc-800)",
                        borderRadius: "2px",
                        transition: "background 0.5s ease-out",
                        transitionDelay: `${catIdx * 0.1 + (level * 0.1)}s`
                      }}
                    />
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
