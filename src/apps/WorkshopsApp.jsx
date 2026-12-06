import React from 'react';
import {
    ChalkboardTeacher,
    PresentationChart,
    ShieldCheck,
    EnvelopeSimple,
    LinkedinLogo,
    FacebookLogo,
    InstagramLogo,
    ArrowUpRight,
} from '@phosphor-icons/react';
import { offerings, profile } from '../data';

const offeringIcons = {
    workshops: ShieldCheck,
    orientations: PresentationChart,
    classes: ChalkboardTeacher,
};

// Dedicated window for hiring Prajjwal for workshops, orientation/intro sessions, and classes
const WorkshopsApp = ({ openApp }) => (
    <div className="os-scroll h-full p-6 sm:p-7">
        <div className="flex flex-col gap-3 border-b border-hairline pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
                <p className="font-mono text-xs text-signal">Available for hire · Colleges, tech clubs &amp; teams</p>
                <h1 className="mt-1 text-2xl font-bold tracking-tight">Workshops, Orientations &amp; Classes</h1>
                <p className="mt-1 max-w-xl text-sm text-muted">
                    Assistant Lecturer at United Technical College teaching Network &amp; Cyber Security and C Programming. Bring practical cybersecurity, networking, and embedded systems sessions to your campus or cohort.
                </p>
            </div>
            <button onClick={() => openApp('mail')} className="os-btn-primary shrink-0">
                <EnvelopeSimple size={16} weight="bold" /> Book a session
            </button>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-3">
            {offerings.map((item) => {
                const Icon = offeringIcons[item.id] || ChalkboardTeacher;
                return (
                    <article
                        key={item.id}
                        className="flex flex-col rounded-lg border border-hairline bg-mantle/80 p-4"
                    >
                        <div className="flex items-center justify-between gap-2">
                            <span className="grid h-9 w-9 place-items-center rounded-md bg-accent/15 text-accent">
                                <Icon size={20} weight="duotone" />
                            </span>
                            <span className="font-mono text-[11px] text-muted">{item.tag}</span>
                        </div>
                        <h2 className="mt-3 text-base font-bold leading-snug">{item.title}</h2>
                        <p className="mt-1.5 text-xs leading-relaxed text-muted">{item.summary}</p>
                        <ul className="mt-4 flex flex-wrap gap-1.5 pt-2 border-t border-hairline/70">
                            {item.topics.map((topic) => (
                                <li
                                    key={topic}
                                    className="rounded bg-surface/90 px-2 py-0.5 text-[11px] font-medium text-ink"
                                >
                                    {topic}
                                </li>
                            ))}
                        </ul>
                    </article>
                );
            })}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-accent/25 bg-accent/10 p-4">
            <div className="text-sm">
                <p className="font-semibold text-ink">Planning a workshop, orientation, or guest class?</p>
                <p className="text-xs text-muted">Share your audience, preferred topic, and date — in person (Chitwan / Nepal) or online.</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="os-btn-plain !py-1.5 text-xs">
                    <LinkedinLogo size={15} weight="fill" className="text-[#38bdf8]" /> LinkedIn <ArrowUpRight size={12} />
                </a>
                <a href={profile.facebook} target="_blank" rel="noopener noreferrer" className="os-btn-plain !py-1.5 text-xs">
                    <FacebookLogo size={15} weight="fill" className="text-[#60a5fa]" /> Facebook <ArrowUpRight size={12} />
                </a>
                <a href={profile.instagram} target="_blank" rel="noopener noreferrer" className="os-btn-plain !py-1.5 text-xs">
                    <InstagramLogo size={15} weight="fill" className="text-[#f472b6]" /> Instagram <ArrowUpRight size={12} />
                </a>
            </div>
        </div>
    </div>
);

export default WorkshopsApp;
