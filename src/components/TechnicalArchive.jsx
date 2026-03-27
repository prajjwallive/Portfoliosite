import React, { useEffect, useRef } from "react";
import { technicalArchive } from "../data/content";
import { Archive as ArchiveIcon } from "lucide-react";

export default function TechnicalArchive() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.15 }
    );
    const els = ref.current?.querySelectorAll(".reveal");
    els?.forEach((el) => observer.observe(el));
    return () => els?.forEach((el) => observer.unobserve(el));
  }, []);

  return (
    <section className="section pb-24" id="archive" ref={ref} aria-label="Documentation archive">
      <div className="container">
        <div className="reveal">
          <div className="section-label" style={{ fontFamily: "var(--font-mono)", color: "var(--emerald-500)", border: "1px solid rgba(16,185,129,0.2)", padding: "0.25rem 0.75rem", borderRadius: "100px", display: "inline-flex", alignItems: "center", gap: "0.5rem", fontSize: "0.8rem", marginBottom: "1rem" }}>
            <ArchiveIcon size={14} /> Documentation
          </div>
          <h2 className="section-title">The Technical Archive</h2>
          <p className="section-subtitle" style={{ marginBottom: "2.5rem" }}>
            Technical publications, and credentials.
          </p>
        </div>

        <div className="archive-table" style={{ width: "100%", overflowX: "auto" }}>
          <table style={{ width: "100%", minWidth: "600px", borderCollapse: "collapse", textAlign: "left" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid var(--zinc-800)", color: "var(--zinc-500)", fontFamily: "var(--font-mono)", fontSize: "0.8rem", }}>
                <th style={{ padding: "1rem" }}>Year</th>
                <th style={{ padding: "1rem" }}>Title</th>
                <th style={{ padding: "1rem", width: "40%" }}>Description</th>
                <th style={{ padding: "1rem" }}>Type</th>
              </tr>
            </thead>
            <tbody>
              {technicalArchive.map((item, i) => (
                <tr key={i} className="reveal" style={{ borderBottom: "1px solid var(--zinc-900)", transitionDelay: `${i * 0.1}s` }}>
                  <td style={{ padding: "1.25rem 1rem", color: "var(--zinc-400)", fontFamily: "var(--font-mono)", fontSize: "0.85rem" }}>{item.date}</td>
                  <td style={{ padding: "1.25rem 1rem", color: "var(--zinc-50)", fontWeight: "600" }}>{item.title}</td>
                  <td style={{ padding: "1.25rem 1rem", color: "var(--zinc-400)", fontSize: "0.9rem" }}>{item.description}</td>
                  <td style={{ padding: "1.25rem 1rem" }}>
                    <span style={{ background: "rgba(16,185,129,0.1)", color: "var(--emerald-500)", padding: "0.3rem 0.6rem", borderRadius: "100px", fontSize: "0.75rem", fontFamily: "var(--font-mono)", fontWeight: "600" }}>
                      {item.type}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
