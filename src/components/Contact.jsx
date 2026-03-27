import React, { useEffect, useRef } from "react";
import { profileData } from "../data/content";
import { Mail, Download, Send } from "lucide-react";

export default function Contact() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.2 }
    );
    const els = ref.current?.querySelectorAll(".reveal");
    els?.forEach((el) => observer.observe(el));
    return () => els?.forEach((el) => observer.unobserve(el));
  }, []);

  return (
    <section className="section" id="contact" ref={ref} aria-label="Contact">
      <div className="container">
        <div className="contact-wrapper reveal">
          <h2 className="contact-title">Let's Build Something Extraordinary</h2>
          <p className="contact-desc">
            Open to collaborations, speaking engagements, and engineering partnerships. 
            Reach out and let's create impact together.
          </p>
          <div className="contact-actions">
            <a
              href={`mailto:${profileData.email}`}
              className="btn-primary"
              aria-label="Send email"
            >
              <Send size={16} /> Get In Touch
            </a>
            <a
              href={profileData.resumeFile}
              className="btn-secondary"
              download
              aria-label="Download resume"
            >
              <Download size={16} /> Download CV
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
