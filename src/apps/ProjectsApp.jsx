import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FolderSimple, ArrowUpRight, SquaresFour } from '@phosphor-icons/react';
import { projects } from '../data';

const folderTint = {
    IoT: 'text-[#34d399]',
    Security: 'text-[#818cf8]',
    'Computer vision': 'text-[#fb923c]',
    Embedded: 'text-[#60a5fa]',
    Startup: 'text-[#f472b6]',
};

// Native dark Finder/Nautilus-style project file manager
const ProjectsApp = () => {
    const categories = useMemo(() => ['All', ...new Set(projects.map((p) => p.category))], []);
    const [category, setCategory] = useState('All');
    const [selected, setSelected] = useState(projects[0]);
    const visible = category === 'All' ? projects : projects.filter((p) => p.category === category);

    return (
        <div className="flex h-full flex-col bg-base text-ink md:flex-row">
            <aside className="shrink-0 border-b border-hairline bg-mantle p-2 md:w-44 md:border-b-0 md:border-r md:p-3">
                <p className="hidden px-2 pb-1.5 text-xs font-semibold text-muted md:block">Places</p>
                <ul className="flex gap-1 overflow-x-auto md:flex-col">
                    {categories.map((c) => (
                        <li key={c}>
                            <button
                                onClick={() => setCategory(c)}
                                className={`flex w-full items-center gap-2 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-sm transition-colors ${category === c ? 'bg-accent text-white font-semibold' : 'text-ink/90 hover:bg-white/[0.06]'}`}
                            >
                                {c === 'All'
                                    ? <SquaresFour size={16} weight="fill" className={category === c ? 'text-white' : 'text-signal'} />
                                    : <FolderSimple size={16} weight="fill" className={category === c ? 'text-white' : folderTint[c]} />}
                                {c}
                            </button>
                        </li>
                    ))}
                </ul>
            </aside>

            <div className="os-scroll flex-1 p-4">
                <motion.ul layout className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                    <AnimatePresence mode="popLayout">
                        {visible.map((p) => {
                            const isSelected = selected?.title === p.title;
                            return (
                                <motion.li
                                    key={p.title}
                                    layout
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                                >
                                    <button
                                        onClick={() => setSelected(p)}
                                        onDoubleClick={() => { if (p.link) window.open(p.link, '_blank', 'noopener'); }}
                                        className={`flex w-full flex-col items-center gap-1.5 rounded-xl p-3 text-center transition-colors ${isSelected ? 'bg-accent/20 ring-1 ring-accent/40' : 'hover:bg-white/[0.05]'}`}
                                    >
                                        <FolderSimple size={52} weight="duotone" className={folderTint[p.category]} />
                                        <span className={`line-clamp-2 rounded px-1.5 py-0.5 text-xs font-medium leading-tight ${isSelected ? 'bg-accent text-white' : 'text-ink/90'}`}>
                                            {p.title}
                                        </span>
                                    </button>
                                </motion.li>
                            );
                        })}
                    </AnimatePresence>
                </motion.ul>
                <p className="mt-3 text-center text-xs text-muted">Select a project folder to inspect details</p>
            </div>

            <AnimatePresence mode="wait">
                {selected && (
                    <motion.section
                        key={selected.title}
                        initial={{ opacity: 0, x: 8 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -8 }}
                        transition={{ duration: 0.16 }}
                        className="os-scroll shrink-0 border-t border-hairline bg-mantle/70 p-5 md:w-64 md:border-t-0 md:border-l"
                    >
                        <FolderSimple size={56} weight="duotone" className={folderTint[selected.category]} />
                        <h3 className="mt-2 text-lg font-bold leading-tight text-ink">{selected.title}</h3>
                        <p className="text-xs font-medium text-muted">{selected.category}</p>
                        <p className="mt-3 text-sm leading-relaxed text-ink/85">{selected.description}</p>
                        <ul className="mt-3 flex flex-wrap gap-1.5">
                            {selected.tags.map((t) => (
                                <li key={t} className="rounded-md border border-hairline bg-surface px-2 py-0.5 text-xs font-medium text-ink/90">{t}</li>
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
