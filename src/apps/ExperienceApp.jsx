import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from '@phosphor-icons/react';
import { experiences, certifications } from '../data';

const notes = [
    ...experiences.map((e) => ({ kind: 'role', id: e.role, title: e.role, meta: e.period, data: e })),
    ...certifications.map((c) => ({ kind: 'cert', id: c.title, title: c.title, meta: c.date, data: c })),
];

// Native dark Notes-style experience & certification browser
const ExperienceApp = () => {
    const [active, setActive] = useState(notes[0]);

    return (
        <div className="flex h-full flex-col bg-base text-ink sm:flex-row">
            <ul className="os-scroll shrink-0 border-b border-hairline bg-mantle p-2 sm:w-56 sm:border-b-0 sm:border-r">
                {notes.map((n) => (
                    <li key={n.id}>
                        <button
                            onClick={() => setActive(n)}
                            className={`w-full rounded-lg px-3 py-2.5 text-left transition-colors ${active.id === n.id ? 'bg-accent/20 ring-1 ring-accent/35' : 'hover:bg-white/[0.05]'}`}
                        >
                            <p className={`font-semibold leading-tight ${active.id === n.id ? 'text-white' : 'text-ink/90'}`}>{n.title}</p>
                            <p className="mt-0.5 text-xs text-muted">{n.meta} · {n.kind === 'role' ? 'Experience' : 'Certification'}</p>
                        </button>
                    </li>
                ))}
            </ul>

            <AnimatePresence mode="wait">
                <motion.article
                    key={active.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.16 }}
                    className="os-scroll flex-1 bg-base p-6 sm:p-8"
                >
                    <p className="text-xs font-medium text-muted">{active.meta}</p>
                    <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-ink">{active.title}</h2>
                    {active.kind === 'role' ? (
                        <>
                            <p className="mt-0.5 font-medium text-signal">{active.data.company}, {active.data.location}</p>
                            <ul className="mt-5 grid gap-2.5 text-[15px] leading-relaxed text-ink/90">
                                {active.data.description.map((d) => (
                                    <li key={d} className="flex gap-3">
                                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                                        {d}
                                    </li>
                                ))}
                            </ul>
                        </>
                    ) : (
                        <>
                            <p className="mt-1 text-muted">{active.data.issuer}</p>
                            {active.data.link && (
                                <a href={active.data.link} target="_blank" rel="noopener noreferrer" className="os-btn-primary mt-5">
                                    View <ArrowUpRight size={14} weight="bold" />
                                </a>
                            )}
                        </>
                    )}
                </motion.article>
            </AnimatePresence>
        </div>
    );
};

export default ExperienceApp;
