import React, { useEffect, useRef } from "react";
import { archiveDocuments } from "../data/content";
import { Archive as ArchiveIcon, Download } from "lucide-react";

export default function Archive() {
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
    <section className="section" id="archive" ref={ref} aria-label="Documentation archive">
      <div className="container">
        <div className="reveal">
          <div className="section-label">
            <ArchiveIcon size={13} /> Documentation
          </div>
          <h2 className="section-title">The Media Vault</h2>
          <p className="section-subtitle" style={{ marginBottom: "2.5rem" }}>
            Technical publications, certifications, and academic credentials — available for download.
          </p>
        </div>

        <div className="archive-grid">
          {archiveDocuments.map((doc, i) => {
            const Icon = doc.icon;
            return (
              <a
                key={i}
                href={doc.file}
                download
                className="archive-card reveal"
                style={{ transitionDelay: `${i * 0.1}s` }}
                aria-label={`Download ${doc.title}`}
              >
                <div className="archive-icon">
                  <Icon size={20} />
                </div>
                <div>
                  <h3 className="archive-card-title">{doc.title}</h3>
                  <p className="archive-card-desc">{doc.description}</p>
                </div>
                <div className="archive-card-type">
                  <Download size={12} /> {doc.type}
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
