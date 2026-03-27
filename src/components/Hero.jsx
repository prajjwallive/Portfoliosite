import React from "react";
import { profileData } from "../data/content";
import { ArrowDown, Download, Eye, Cpu, Trophy, Users } from "lucide-react";

export default function Hero() {
  return (
    <section className="hero" id="hero" aria-label="Hero section">
      <div className="hero-bg">
        <div className="hero-grid-pattern" />
        <div className="hero-glow hero-glow-1" />
        <div className="hero-glow hero-glow-2" />
      </div>

      <div className="hero-content">
        <div className="hero-eyebrow">Portfolio // 2026</div>

        <h1 className="hero-headline">
          {profileData.name} <span className="accent">//</span>
          <br />
          Engineering Innovation
          <br />
          <span className="accent">&</span> Strategic Leadership
        </h1>

        <p className="hero-subtitle">{profileData.subtitle}</p>

        <div className="hero-badges">
          <span className="hero-badge">
            <Cpu /> Registered Computer Engineer
          </span>
          <span className="hero-badge">
            <Users /> UTC President
          </span>
          <span className="hero-badge">
            <Trophy /> 3× Hackathon Champion
          </span>
        </div>

        <div className="hero-actions">
          <a href="#projects" className="btn-primary" aria-label="View portfolio">
            <Eye size={16} /> View Portfolio
          </a>
          <a
            href={profileData.resumeFile}
            className="btn-secondary"
            download
            aria-label="Download resume"
          >
            <Download size={16} /> Download Resume
          </a>
        </div>
      </div>

      <div className="hero-scroll-indicator" aria-hidden="true">
        <ArrowDown size={14} />
        Scroll
      </div>
    </section>
  );
}
