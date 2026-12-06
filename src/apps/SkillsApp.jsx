import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code, Globe, Cpu, Wrench, ShieldCheck, Megaphone } from '@phosphor-icons/react';
import { skillGroups } from '../data';

const meta = {
    Languages: { icon: Code, color: '#c2410c' },
    Web: { icon: Globe, color: '#0369a1' },
    'IoT & Embedded': { icon: Cpu, color: '#0f766e' },
    'Networking & Security': { icon: ShieldCheck, color: '#1d4ed8' },
    Tools: { icon: Wrench, color: '#475569' },
    Leadership: { icon: Megaphone, color: '#b45309' },
};

// Native dark System Settings-style toolkit browser
const SkillsApp = () => {
    const [active, setActive] = useState(skillGroups[0].title);
    const group = skillGroups.find((g) => g.title === active);
    const { icon: ActiveIcon, color } = meta[active];

    return (
        <div className="flex h-full flex-col bg-base text-ink sm:flex-row">
            <ul className="os-scroll flex shrink-0 gap-1 overflow-x-auto border-b border-hairline bg-mantle p-2 sm:block sm:w-52 sm:border-b-0 sm:border-r">
                {skillGroups.map((g) => {
                    const { icon: Icon, color: c } = meta[g.title];
                    const isSelected = active === g.title;
                    return (
                        <li key={g.title}>
                            <button
                                onClick={() => setActive(g.title)}
                                className={`flex w-full items-center gap-2.5 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-sm transition-colors ${isSelected ? 'bg-accent text-white font-semibold' : 'text-ink/90 hover:bg-white/[0.06]'}`}
                            >
                                <span className="grid h-6 w-6 place-items-center rounded-md text-white" style={{ backgroundColor: c }}>
                                    <Icon size={14} weight="fill" />
                                </span>
                                {g.title}
                            </button>
                        </li>
                    );
                })}
            </ul>

            <div className="os-scroll flex-1 bg-base p-6">
                <div className="flex items-center gap-3">
                    <span className="app-icon h-11 w-11" style={{ backgroundColor: color }}>
                        <ActiveIcon size={24} weight="fill" />
                    </span>
                    <div>
                        <h2 className="text-xl font-bold text-ink">{group.title}</h2>
                        <p className="text-sm text-muted">{group.skills.length} items installed</p>
                    </div>
                </div>
                <ul className="mt-5 divide-y divide-hairline rounded-xl border border-hairline bg-[#26272d]">
                    {group.skills.map((s, i) => (
                        <motion.li
                            key={`${active}-${s}`}
                            initial={{ opacity: 0, x: -6 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.03 }}
                            className="flex items-center justify-between px-4 py-3 text-[15px] text-ink"
                        >
                            {s}
                            <span className="rounded-full bg-[#22c55e]/15 px-2.5 py-0.5 text-xs font-medium text-[#4ade80]">Installed</span>
                        </motion.li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default SkillsApp;
