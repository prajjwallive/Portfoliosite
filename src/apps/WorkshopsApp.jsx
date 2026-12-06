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

// Native dark-graphite window for hiring Prajjwal for workshops, orientations, and classes
const WorkshopsApp = ({ openApp }) => (
    <div className="os-scroll h-full bg-base p-6 text-ink sm:p-7">
        <div className="flex flex-col gap-3 border-b border-hairline pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
                <p className="text-xs font-medium text-signal">Available for hire · Colleges, tech clubs &amp; teams</p>
                <h1 className="mt-1 text-2xl font-bold tracking-tight text-ink">Workshops, Orientations &amp; Classes</h1>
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
                        className="flex flex-col rounded-xl border border-hairline bg-[#26272d] p-4"
                    >
                        <div className="flex items-center justify-between gap-2">
                            <span className="grid h-9 w-9 place-items-center rounded-lg bg-white/[0.07] text-signal">
                                <Icon size={20} weight="duotone" />
                            </span>
                            <span className="text-[11px] font-medium text-muted">{item.tag}</span>
                        </div>
                        <h2 className="mt-3 text-base font-bold leading-snug text-ink">{item.title}</h2>
                        <p className="mt-1.5 text-xs leading-relaxed text-muted">{item.summary}</p>
                        <ul className="mt-4 flex flex-wrap gap-1.5 border-t border-hairline pt-3">
                            {item.topics.map((topic) => (
                                <li
                                    key={topic}
                                    className="rounded-md border border-hairline bg-mantle px-2 py-0.5 text-[11px] font-medium text-ink/90"
                                >
                                    {topic}
                                </li>
                            ))}
                        </ul>
                    </article>
                );
            })}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-hairline bg-mantle p-4">
            <div className="text-sm">
                <p className="font-semibold text-ink">Planning a workshop, orientation, or guest class?</p>
                <p className="text-xs text-muted">Share your audience, preferred topic, and date — in person (Chitwan / Nepal) or online.</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="os-btn-plain !py-1.5 text-xs">
                    <LinkedinLogo size={15} weight="fill" className="text-[#60a5fa]" /> LinkedIn <ArrowUpRight size={12} />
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
