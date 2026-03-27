import React, { useEffect, useRef } from "react";
import { profileData } from "../data/content";
import { Send, Github, Linkedin, Instagram } from "lucide-react";

export default function ContactPage() {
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
    <>
      <section className="section" id="contact" ref={ref} aria-label="Contact">
        <div className="container">
          <div className="contact-wrapper reveal">
            <h2 className="contact-title">Let's Build Something Extraordinary</h2>
            <p className="contact-desc">
              Open to collaborations, engineering partnerships, and networking.
            </p>
            <div className="contact-actions">
              <a
                href={`mailto:${profileData.email}`}
                className="btn-primary"
                aria-label="Send email"
              >
                <Send size={16} /> Get In Touch
              </a>
              <a href={profileData.socials.github} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                <Github size={16} />
              </a>
              <a href={profileData.socials.linkedin} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                <Linkedin size={16} />
              </a>
              <a href={profileData.socials.instagram} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                <Instagram size={16} /> 
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
