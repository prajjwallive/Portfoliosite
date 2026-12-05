import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Medal, Megaphone } from '@phosphor-icons/react';
import { wins, organized } from '../data';

const TrophiesApp = () => (
    <div className="os-scroll h-full p-5 sm:p-6">
        <div className="flex items-baseline justify-between">
            <h2 className="text-xl font-bold">Honours &amp; awards</h2>
            <span className="text-sm text-muted">{wins.length} honours</span>
        </div>

        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {wins.map((w, i) => {
                const gold = w.tier === 'gold';
                const Icon = gold ? Trophy : Medal;
                return (
                    <motion.li
                        key={w.event}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.06 * i, type: 'spring', stiffness: 260, damping: 22 }}
                        whileHover={{ y: -3 }}
                        className="group relative overflow-hidden rounded-xl border border-hairline bg-white/[0.05] p-4"
                    >
                        {/* Shine sweep on hover */}
                        <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/15 opacity-0 transition-all duration-700 group-hover:left-[120%] group-hover:opacity-100" />
                        <div className="flex items-center gap-3">
                            <span className={`app-icon h-11 w-11 ${gold ? 'bg-gradient-to-br from-[#FFD54A] to-[#F2A900]' : 'bg-gradient-to-br from-[#D9DEE6] to-[#9AA4B2]'}`}>
                                <Icon size={24} weight="fill" />
                            </span>
                            <div>
                                <p className="text-xs font-bold uppercase tracking-wide text-muted">{w.badge}</p>
                                <h3 className="font-semibold leading-tight">{w.event}</h3>
                            </div>
                        </div>
                        <p className="mt-3 text-sm text-muted leading-relaxed">{w.description}</p>
                    </motion.li>
                );
            })}
        </ul>

        <h2 className="mt-6 text-xl font-bold">Leadership</h2>
        <ul className="mt-3 grid gap-2">
            {organized.map((o) => (
                <li key={o.event} className="flex items-start gap-3 rounded-xl border border-hairline bg-white/[0.04] p-3">
                    <span className="app-icon h-9 w-9 shrink-0 bg-gradient-to-br from-[#5AC8FA] to-[#0A7CFF]">
                        <Megaphone size={18} weight="fill" />
                    </span>
                    <div>
                        <h3 className="font-semibold">{o.event}</h3>
                        <p className="text-sm text-muted">{o.description}</p>
                    </div>
                </li>
            ))}
        </ul>
    </div>
);

export default TrophiesApp;
