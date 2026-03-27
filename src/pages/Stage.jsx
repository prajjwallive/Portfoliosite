import React, { useEffect, useRef } from "react";
import { toastmastersData } from "../data/content";
import { Mic, Award, PlayCircle, Image as ImageIcon } from "lucide-react";

export default function Stage() {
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
    <div className="container" style={{ paddingTop: "2rem" }}>
      <section className="section" id="stage" ref={ref} aria-label="Leadership Stage">
        <div className="reveal" style={{ marginBottom: "4rem", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "2rem" }}>
          <div style={{ flex: "1 1 min(100%, 600px)" }}>
            <div className="section-label" style={{ fontFamily: "var(--font-mono)", color: "var(--emerald-500)", border: "1px solid rgba(16,185,129,0.2)", padding: "0.25rem 0.75rem", borderRadius: "100px", display: "inline-flex", alignItems: "center", gap: "0.5rem", fontSize: "0.8rem", marginBottom: "1rem" }}>
              <Mic size={14} /> Public Speaking & Leadership
            </div>
            <h2 className="section-title">The Leadership Loop</h2>
            <p className="section-subtitle" style={{ marginBottom: "2.5rem" }}>
              A continuous cycle of speaking, organizing, and leading technology communities. Toastmasters forms the core of my external communication strategy.
            </p>
            
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "2rem" }}>
              <div style={{ background: "rgba(16, 185, 129, 0.1)", border: "1px solid var(--emerald-500)", padding: "0.5rem 1rem", borderRadius: "100px", color: "var(--emerald-500)", display: "flex", alignItems: "center", gap: "0.5rem", fontFamily: "var(--font-mono)", fontSize: "0.8rem", fontWeight: "600" }}>
                <Award size={16} /> {toastmastersData.badge}
              </div>
            </div>

            <h3 style={{ fontSize: "1.2rem", color: "var(--zinc-200)", marginBottom: "1rem" }}>Strategic Roles</h3>
            <div style={{ borderLeft: "2px solid var(--zinc-800)", paddingLeft: "1.5rem" }}>
              {toastmastersData.roles.map((role, i) => (
                <div key={i} className="reveal" style={{ position: "relative", marginBottom: "2rem", transitionDelay: `${i * 0.15}s` }}>
                  <div style={{ position: "absolute", left: "-30px", top: "5px", width: "12px", height: "12px", borderRadius: "50%", background: "var(--emerald-500)", border: "2px solid var(--zinc-950)", boxShadow: "0 0 0 3px rgba(16,185,129,0.2)" }} />
                  <div style={{ fontSize: "1.1rem", fontWeight: "800", color: "var(--zinc-50)" }}>{role.title}</div>
                  <div style={{ fontSize: "0.8rem", color: "var(--emerald-500)", fontFamily: "var(--font-mono)", marginTop: "0.25rem", marginBottom: "0.75rem" }}>{role.period}</div>
                  
                  {role.description && (
                    <div style={{ fontSize: "0.85rem", color: "var(--zinc-400)", lineHeight: "1.6", whiteSpace: "pre-line" }}>
                      {role.description}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div style={{ flex: "1 1 min(100%, 400px)", position: "relative" }}>
            <div style={{ aspectRatio: "16/9", background: "var(--zinc-900)", borderRadius: "var(--border-radius)", border: "1px solid var(--zinc-800)", overflow: "hidden", position: "relative" }}>
               {/* Embed YouTube Video */}
               <iframe
                 width="100%"
                 height="100%"
                 src={`https://www.youtube.com/embed/${toastmastersData.videoId}`}
                 title="YouTube video player"
                 frameBorder="0"
                 allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                 allowFullScreen
                 style={{ position: "absolute", top: 0, left: 0 }}
               ></iframe>
            </div>
            
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginTop: "1rem" }}>
               {toastmastersData.gallery.map((img, i) => (
                 <div key={i} style={{ aspectRatio: "4/3", background: "var(--zinc-900)", borderRadius: "var(--border-radius-sm)", display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid var(--zinc-800)", position: "relative", overflow: "hidden" }}>
                   <img src={img} alt={`Gallery image ${i+1}`} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                 </div>
               ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
