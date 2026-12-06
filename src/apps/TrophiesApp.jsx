import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Medal, Megaphone } from '@phosphor-icons/react';
import { wins, organized } from '../data';

const TrophiesApp = () => (
    <div className="os-scroll h-full bg-base p-5 text-ink sm:p-6">
        <div className="flex items-baseline justify-between">
            <h2 className="text-xl font-bold text-ink">Honours &amp; awards</h2>
            <span className="text-sm text-muted">{wins.length} honours</span>
        </div>

        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {wins.map((w, i) => {
                const gold = w.tier === 'gold';
                const Icon = gold ? Trophy : Medal;
                return (
                    <motion.li
                        key={w.event}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.04 * i, duration: 0.25 }}
                        className="rounded-xl border border-hairline bg-[#26272d] p-4"
                    >
                        <div className="flex items-center gap-3">
                            <span
                                className="app-icon h-10 w-10 shrink-0"
                                style={{ backgroundColor: gold ? '#b45309' : '#475569' }}
                            >
                                <Icon size={20} weight="fill" />
                            </span>
                            <div>
                                <p className="text-xs font-medium text-muted">{w.badge}</p>
                                <h3 className="font-semibold leading-tight text-ink">{w.event}</h3>
                            </div>
                        </div>
                        <p className="mt-3 text-sm leading-relaxed text-muted">{w.description}</p>
                    </motion.li>
                );
            })}
        </ul>

        <h2 className="mt-6 text-xl font-bold text-ink">Leadership</h2>
        <ul className="mt-3 grid gap-2">
            {organized.map((o) => (
                <li key={o.event} className="flex items-start gap-3 rounded-xl border border-hairline bg-[#26272d] p-3.5">
                    <span className="app-icon h-9 w-9 shrink-0 bg-accent">
                        <Megaphone size={17} weight="fill" />
                    </span>
                    <div>
                        <h3 className="font-semibold text-ink">{o.event}</h3>
                        <p className="text-sm text-muted">{o.description}</p>
                    </div>
                </li>
            ))}
        </ul>
    </div>
);

export default TrophiesApp;
