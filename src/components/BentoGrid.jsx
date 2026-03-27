import React, { useEffect, useRef } from "react";
import { bentoCards } from "../data/content";
import { Layers } from "lucide-react";

export default function BentoGrid() {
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
    <section className="section" id="projects" ref={ref} aria-label="Projects">
      <div className="container">
        <div className="reveal">
          <div className="section-label">
            <Layers size={13} /> Projects & Achievements
          </div>
          <h2 className="section-title">The Achievement Bento</h2>
          <p className="section-subtitle" style={{ marginBottom: "2.5rem" }}>
            A curated grid of engineering milestones, competitive victories, and disciplined pursuits.
          </p>
        </div>

        <div className="bento-grid">
          {bentoCards.map((card, i) => {
            const Icon = card.icon;
            return (
              <article
                key={card.id}
                className={`bento-card size-${card.size} reveal`}
                style={{ transitionDelay: `${i * 0.08}s` }}
                aria-label={card.title}
              >
                <div className="bento-card-header">
                  <div className={`bento-icon-wrap ${card.accent}`}>
                    <Icon size={22} />
                  </div>
                  <span className="bento-tag">{card.tag}</span>
                </div>

                <div className="bento-card-body">
                  <h3 className="bento-card-title">{card.title}</h3>
                  <p className="bento-card-subtitle">{card.subtitle}</p>
                  <p className="bento-card-desc">{card.description}</p>
                </div>

                <div className="bento-stats">
                  {card.stats.map((stat) => (
                    <div key={stat.label}>
                      <span className="bento-stat-value">{stat.value}</span>
                      <span className="bento-stat-label">{stat.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
