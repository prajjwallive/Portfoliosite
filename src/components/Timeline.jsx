import React, { useEffect, useRef } from "react";
import { timelineData } from "../data/content";
import { GitBranch } from "lucide-react";

export default function Timeline() {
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
    <section className="section" id="leadership" ref={ref} aria-label="Leadership timeline">
      <div className="container">
        <div className="reveal">
          <div className="section-label">
            <GitBranch size={13} /> Leadership Journey
          </div>
          <h2 className="section-title">The Leadership Timeline</h2>
          <p className="section-subtitle" style={{ marginBottom: "3rem" }}>
            A progression of roles that shaped an engineering leader—from speech craft to tech presidency.
          </p>
        </div>

        <div className="timeline">
          {timelineData.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={i}
                className={`timeline-item ${item.current ? "current" : ""} reveal`}
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                <div className="timeline-dot" />
                <div className="timeline-header">
                  <span className="timeline-role">{item.role}</span>
                  <span className="timeline-org">@ {item.organization}</span>
                  {item.current && <span className="timeline-badge-current">Current</span>}
                </div>
                <div className="timeline-period">{item.period}</div>
                <p className="timeline-desc">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
