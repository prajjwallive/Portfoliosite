import React from 'react';
import {
    GithubLogo,
    LinkedinLogo,
    FacebookLogo,
    InstagramLogo,
    FilePdf,
    EnvelopeSimple,
    ChalkboardTeacher,
} from '@phosphor-icons/react';
import { profile } from '../data';
import KaliLogo from '../os/KaliLogo';

const specs = [
    { label: 'Role', value: profile.role },
    { label: 'Focus', value: profile.focus },
    { label: 'Education', value: profile.education },
    { label: 'Base', value: profile.location },
    { label: 'Club', value: profile.club },
];

// System-info profile window with Kali emblem, bio, hire callout, and social links
const AboutApp = ({ openApp }) => (
    <div className="os-scroll h-full p-6 sm:p-8">
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start sm:gap-7">
            <div
                aria-hidden="true"
                className="relative grid h-32 w-32 shrink-0 place-items-center rounded-2xl border border-accent/35 bg-mantle text-4xl font-black text-ink shadow-window"
            >
                <KaliLogo size={96} className="absolute text-accent/15" />
                <span className="relative tracking-tight text-accent">{profile.initials}</span>
            </div>
            <div className="text-center sm:text-left">
                <h1 className="text-3xl font-bold tracking-tight">{profile.name}</h1>
                <p className="mt-0.5 text-sm font-medium text-signal">{profile.role}</p>
                <dl className="mt-4 grid gap-1.5 text-sm">
                    {specs.map((s) => (
                        <div key={s.label} className="grid grid-cols-[5.5rem_1fr] gap-3 text-left">
                            <dt className="font-semibold text-right sm:text-left">{s.label}</dt>
                            <dd className="text-muted">{s.value}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </div>

        <div className="mt-6 grid gap-3 text-[15px] leading-relaxed text-ink/95">
            {profile.bio.map((p) => <p key={p}>{p}</p>)}
        </div>

        {/* Hireable workshops, orientation sessions, and classes callout */}
        <div className="mt-5 flex flex-col justify-between gap-3 rounded-lg border border-accent/25 bg-mantle/90 p-4 sm:flex-row sm:items-center">
            <div>
                <p className="text-sm font-semibold text-ink">Available for Workshops, Orientations &amp; Classes</p>
                <p className="text-xs text-muted">Cybersecurity, Networking, Embedded Systems (ESP32/LoRa) &amp; C Programming.</p>
            </div>
            <button onClick={() => openApp('workshops')} className="os-btn-plain shrink-0 text-xs">
                <ChalkboardTeacher size={16} weight="bold" className="text-signal" /> View sessions
            </button>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
            <button onClick={() => openApp('mail')} className="os-btn-primary">
                <EnvelopeSimple size={16} weight="bold" /> Contact &amp; Hire
            </button>
            {profile.resume && (
                <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="os-btn-plain">
                    <FilePdf size={16} weight="bold" /> Resume
                </a>
            )}
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="os-btn-plain">
                <GithubLogo size={16} weight="bold" /> GitHub
            </a>
            {profile.linkedin && (
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="os-btn-plain">
                    <LinkedinLogo size={16} weight="fill" className="text-[#38bdf8]" /> LinkedIn
                </a>
            )}
            {profile.facebook && (
                <a href={profile.facebook} target="_blank" rel="noopener noreferrer" className="os-btn-plain">
                    <FacebookLogo size={16} weight="fill" className="text-[#60a5fa]" /> Facebook
                </a>
            )}
            {profile.instagram && (
                <a href={profile.instagram} target="_blank" rel="noopener noreferrer" className="os-btn-plain">
                    <InstagramLogo size={16} weight="fill" className="text-[#f472b6]" /> Instagram
                </a>
            )}
        </div>
    </div>
);

export default AboutApp;
