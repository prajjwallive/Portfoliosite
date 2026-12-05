import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code, Globe, Cpu, Wrench, ShieldCheck, Megaphone } from '@phosphor-icons/react';
import { skillGroups } from '../data';

const meta = {
    Languages: { icon: Code, color: 'from-[#FF9F0A] to-[#FF6B00]' },
    Web: { icon: Globe, color: 'from-[#5AC8FA] to-[#0A7CFF]' },
    'IoT & Embedded': { icon: Cpu, color: 'from-[#4CD98A] to-[#22B07D]' },
    'Networking & Security': { icon: ShieldCheck, color: 'from-[#B18CFF] to-[#7C5CFF]' },
    Tools: { icon: Wrench, color: 'from-[#A1A1AA] to-[#6E6E73]' },
    Leadership: { icon: Megaphone, color: 'from-[#FF7AA8] to-[#FF4D8D]' },
};

// System Settings style: pane list on the left, selected pane on the right
const SkillsApp = () => {
    const [active, setActive] = useState(skillGroups[0].title);
    const group = skillGroups.find((g) => g.title === active);
    const { icon: ActiveIcon, color } = meta[active];

    return (
        <div className="flex h-full flex-col sm:flex-row">
            <ul className="os-scroll sm:w-52 shrink-0 border-b sm:border-b-0 sm:border-r border-hairline bg-white/[0.03] p-2 flex sm:block gap-1 overflow-x-auto">
                {skillGroups.map((g) => {
                    const { icon: Icon, color: c } = meta[g.title];
                    return (
                        <li key={g.title}>
                            <button
                                onClick={() => setActive(g.title)}
                                className={`flex w-full items-center gap-2.5 whitespace-nowrap rounded-lg px-2 py-1.5 text-sm transition-colors ${active === g.title ? 'bg-accent text-white' : 'hover:bg-white/10'}`}
                            >
                                <span className={`app-icon h-6 w-6 bg-gradient-to-br ${c} !shadow-none`}><Icon size={14} weight="fill" /></span>
                                {g.title}
                            </button>
                        </li>
                    );
                })}
            </ul>

            <div className="os-scroll flex-1 p-6">
                <div className="flex items-center gap-3">
                    <span className={`app-icon h-12 w-12 bg-gradient-to-br ${color}`}><ActiveIcon size={26} weight="fill" /></span>
                    <div>
                        <h2 className="text-xl font-bold">{group.title}</h2>
                        <p className="text-sm text-muted">{group.skills.length} items installed</p>
                    </div>
                </div>
                <ul className="mt-5 divide-y divide-hairline rounded-xl border border-hairline bg-white/[0.05]">
                    {group.skills.map((s, i) => (
                        <motion.li
                            key={`${active}-${s}`}
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.04 }}
                            className="flex items-center justify-between px-4 py-3 text-[15px]"
                        >
                            {s}
                            <span className="text-xs font-semibold text-[#32D74B]">Installed</span>
                        </motion.li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default SkillsApp;
