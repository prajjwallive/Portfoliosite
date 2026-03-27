import React from "react";
import { profileData } from "../data/content";
import { ArrowDown, Github, Linkedin, Instagram } from "lucide-react";
import { motion } from "framer-motion";
import SignalSkills from "../components/SignalSkills";
import TechnicalArchive from "../components/TechnicalArchive";

export default function Core() {
  return (
    <div className="page-wrapper">
      <section className="hero" id="hero" aria-label="Hero section">
        <div className="hero-bg" style={{ overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: 0, opacity: 0.15, backgroundImage: "linear-gradient(var(--emerald-500) 1px, transparent 1px), linear-gradient(90deg, var(--emerald-500) 1px, transparent 1px)", backgroundSize: "40px 40px", zIndex: 0, transform: "perspective(1000px) rotateX(45deg) scale(1.5) translateY(-20%)", transformOrigin: "top center" }} />
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at center, transparent, var(--zinc-950) 80%)" }} />
          <div className="hero-glow hero-glow-1" />
          <div className="hero-glow hero-glow-2" />
        </div>

        <div className="hero-content">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="hero-eyebrow"
          >
            Welcome to my Digital Garden
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
            className="hero-headline"
          >
            {profileData.name} <span className="accent">//</span>
            <br />
            {profileData.title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            className="hero-subtitle"
          >
            {profileData.bio}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.3 }}
            className="hero-actions"
            style={{ marginTop: '2rem' }}
          >
            <a href={profileData.socials.github} target="_blank" rel="noopener noreferrer" className="btn-secondary" aria-label="GitHub">
              <Github size={18} /> GitHub Repository
            </a>
            <a href={profileData.socials.linkedin} target="_blank" rel="noopener noreferrer" className="btn-secondary" aria-label="LinkedIn">
              <Linkedin size={18} /> LinkedIn
            </a>
            <a href={profileData.socials.instagram} target="_blank" rel="noopener noreferrer" className="btn-secondary" aria-label="Instagram">
              <Instagram size={18} /> Instagram
            </a>
          </motion.div>
        </div>

        <div className="hero-scroll-indicator" aria-hidden="true" style={{ bottom: '2rem' }}>
          <ArrowDown size={14} />
          Scroll down
        </div>
      </section>

      <SignalSkills />

      <TechnicalArchive />
    </div>
  );
}
