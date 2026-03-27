import React, { useEffect, useRef, useState } from "react";
import { skillsData } from "../data/content";
import { Boxes } from "lucide-react";

export default function SkillsMatrix() {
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
          <div className="section-label">
            <Boxes size={13} /> Competencies
          </div>
          <h2 className="section-title">The Skills Matrix</h2>
          <p className="section-subtitle" style={{ marginBottom: "2.5rem" }}>
            Technical depth and leadership breadth, quantified across three core domains.
          </p>
        </div>

        <div className="skills-grid">
          {Object.entries(skillsData).map(([category, skills], catIdx) => (
            <div
              key={category}
              className="skills-category reveal"
              style={{ transitionDelay: `${catIdx * 0.12}s` }}
            >
              <h3 className="skills-category-title">{category}</h3>
              {skills.map((skill, i) => (
                <div key={skill.name} className="skill-row">
                  <div className="skill-info">
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-pct">{skill.level}%</span>
                  </div>
                  <div className="skill-bar">
                    <div
                      className={`skill-fill ${animated ? "animated" : ""}`}
                      style={{
                        width: animated ? `${skill.level}%` : "0%",
                        transitionDelay: `${catIdx * 0.15 + i * 0.08}s`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
