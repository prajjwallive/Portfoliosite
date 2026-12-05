import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from '@phosphor-icons/react';
import { experiences, certifications } from '../data';

const notes = [
    ...experiences.map((e) => ({ kind: 'role', id: e.role, title: e.role, meta: e.period, data: e })),
    ...certifications.map((c) => ({ kind: 'cert', id: c.title, title: c.title, meta: c.date, data: c })),
];

// Notes-style: list of entries on the left, the open note on the right
const ExperienceApp = () => {
    const [active, setActive] = useState(notes[0]);

    return (
        <div className="flex h-full flex-col sm:flex-row">
            <ul className="os-scroll sm:w-56 shrink-0 border-b sm:border-b-0 sm:border-r border-hairline bg-[#26231A]/70 p-2">
                {notes.map((n) => (
                    <li key={n.id}>
                        <button
                            onClick={() => setActive(n)}
                            className={`w-full rounded-lg px-3 py-2.5 text-left transition-colors ${active.id === n.id ? 'bg-[#FFD54A]/25' : 'hover:bg-white/10'}`}
                        >
                            <p className="font-semibold leading-tight">{n.title}</p>
                            <p className="text-xs text-muted">{n.meta} &middot; {n.kind === 'role' ? 'Experience' : 'Certification'}</p>
                        </button>
                    </li>
                ))}
            </ul>

            <AnimatePresence mode="wait">
                <motion.article
                    key={active.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    className="os-scroll flex-1 bg-[#1F1D17]/70 p-6 sm:p-8"
                >
                    <p className="text-center text-xs text-muted">{active.meta}</p>
                    <h2 className="mt-3 text-2xl font-bold tracking-tight">{active.title}</h2>
                    {active.kind === 'role' ? (
                        <>
                            <p className="text-muted">{active.data.company}, {active.data.location}</p>
                            <ul className="mt-5 grid gap-2.5 text-[15px] leading-relaxed">
                                {active.data.description.map((d) => (
                                    <li key={d} className="flex gap-3">
                                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFD54A]" />
                                        {d}
                                    </li>
                                ))}
                            </ul>
                        </>
                    ) : (
                        <>
                            <p className="text-muted">{active.data.issuer}</p>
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
