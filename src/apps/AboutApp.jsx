import React from 'react';
import { GithubLogo, LinkedinLogo, FilePdf, EnvelopeSimple } from '@phosphor-icons/react';
import { profile } from '../data';

const specs = [
    { label: 'Role', value: profile.role },
    { label: 'Education', value: profile.education },
    { label: 'Base', value: profile.location },
    { label: 'Club', value: profile.club },
    { label: 'Focus', value: profile.focus },
];

// "About This Mac" style profile card
const AboutApp = ({ openApp }) => (
    <div className="os-scroll h-full p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 sm:gap-8">
            <div
                aria-hidden="true"
                className="grid h-36 w-36 shrink-0 place-items-center rounded-full bg-surface text-5xl font-black text-accent ring-4 ring-white/10"
            >
                {profile.initials}
            </div>
            <div className="text-center sm:text-left">
                <h1 className="text-3xl font-bold tracking-tight">{profile.name}</h1>
                <p className="text-muted">{profile.role} &middot; {profile.status}</p>
                <dl className="mt-4 grid gap-1.5 text-sm">
                    {specs.map((s) => (
                        <div key={s.label} className="grid grid-cols-[6rem_1fr] gap-3 text-left">
                            <dt className="font-semibold text-right sm:text-left">{s.label}</dt>
                            <dd className="text-muted">{s.value}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </div>

        <div className="mt-6 grid gap-3 text-[15px] leading-relaxed">
            {profile.bio.map((p) => <p key={p}>{p}</p>)}
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
            <button onClick={() => openApp('mail')} className="os-btn-primary"><EnvelopeSimple size={16} weight="bold" /> Contact me</button>
            {profile.resume && <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="os-btn-plain"><FilePdf size={16} weight="bold" /> Resume</a>}
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="os-btn-plain"><GithubLogo size={16} weight="bold" /> GitHub</a>
            {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="os-btn-plain"><LinkedinLogo size={16} weight="bold" /> LinkedIn</a>}
        </div>
    </div>
);

export default AboutApp;
