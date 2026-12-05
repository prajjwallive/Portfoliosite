import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FolderSimple, ArrowUpRight, SquaresFour } from '@phosphor-icons/react';
import { projects } from '../data';

const folderTint = {
    IoT: 'text-[#22B07D]',
    Security: 'text-[#7C5CFF]',
    'Computer vision': 'text-[#FF8A00]',
    Embedded: 'text-[#0A7CFF]',
    Startup: 'text-[#FF4D8D]',
};

// File-manager style browser: categories on the left, folders in the middle, preview pane
const ProjectsApp = () => {
    const categories = useMemo(() => ['All', ...new Set(projects.map((p) => p.category))], []);
    const [category, setCategory] = useState('All');
    const [selected, setSelected] = useState(projects[0]);
    const visible = category === 'All' ? projects : projects.filter((p) => p.category === category);

    return (
        <div className="flex h-full flex-col md:flex-row">
            <aside className="md:w-44 shrink-0 border-b md:border-b-0 md:border-r border-hairline bg-white/[0.03] p-2 md:p-3">
                <p className="hidden md:block px-2 pb-1 text-[11px] font-semibold uppercase tracking-wide text-muted">Places</p>
                <ul className="flex md:flex-col gap-1 overflow-x-auto">
                    {categories.map((c) => (
                        <li key={c}>
                            <button
                                onClick={() => setCategory(c)}
                                className={`flex w-full items-center gap-2 whitespace-nowrap rounded-md px-2 py-1.5 text-sm transition-colors ${category === c ? 'bg-white/15 font-semibold' : 'hover:bg-white/10'}`}
                            >
                                {c === 'All'
                                    ? <SquaresFour size={16} weight="fill" className="text-accent" />
                                    : <FolderSimple size={16} weight="fill" className={folderTint[c]} />}
                                {c}
                            </button>
                        </li>
                    ))}
                </ul>
            </aside>

            <div className="os-scroll flex-1 p-4">
                <motion.ul layout className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    <AnimatePresence mode="popLayout">
                        {visible.map((p) => (
                            <motion.li
                                key={p.title}
                                layout
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.8 }}
                                transition={{ type: 'spring', stiffness: 300, damping: 26 }}
                            >
                                <button
                                    onClick={() => setSelected(p)}
                                    onDoubleClick={() => { if (p.link) window.open(p.link, '_blank', 'noopener'); }}
                                    className={`flex w-full flex-col items-center gap-1.5 rounded-xl p-3 text-center transition-colors ${selected?.title === p.title ? 'bg-accent/25' : 'hover:bg-white/10'}`}
                                >
                                    <FolderSimple size={56} weight="duotone" className={folderTint[p.category]} />
                                    <span className={`text-xs leading-tight line-clamp-2 rounded px-1 ${selected?.title === p.title ? 'bg-accent text-white' : ''}`}>
                                        {p.title}
                                    </span>
                                </button>
                            </motion.li>
                        ))}
                    </AnimatePresence>
                </motion.ul>
                <p className="mt-3 text-center text-xs text-muted">Double-click a folder to open it</p>
            </div>

            <AnimatePresence mode="wait">
                {selected && (
                    <motion.section
                        key={selected.title}
                        initial={{ opacity: 0, x: 12 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -12 }}
                        transition={{ duration: 0.18 }}
                        className="os-scroll md:w-64 shrink-0 border-t md:border-t-0 md:border-l border-hairline p-5"
                    >
                        <FolderSimple size={64} weight="duotone" className={folderTint[selected.category]} />
                        <h3 className="mt-2 text-lg font-bold leading-tight">{selected.title}</h3>
                        <p className="text-xs text-muted">{selected.category}</p>
                        <p className="mt-3 text-sm leading-relaxed">{selected.description}</p>
                        <ul className="mt-3 flex flex-wrap gap-1.5">
                            {selected.tags.map((t) => (
                                <li key={t} className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs font-medium">{t}</li>
                            ))}
                        </ul>
                        {selected.link && (
                            <a href={selected.link} target="_blank" rel="noopener noreferrer" className="os-btn-primary mt-4 w-full">
                                Open on {selected.source} <ArrowUpRight size={14} weight="bold" />
                            </a>
                        )}
                    </motion.section>
                )}
            </AnimatePresence>
        </div>
    );
};

export default ProjectsApp;
