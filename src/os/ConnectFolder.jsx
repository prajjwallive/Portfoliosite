import React, { useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
    GithubLogo,
    LinkedinLogo,
    FacebookLogo,
    InstagramLogo,
    ArrowUpRight,
    EnvelopeSimple,
    ChalkboardTeacher,
} from '@phosphor-icons/react';
import { socials } from '../data';

const iconMap = {
    github: GithubLogo,
    linkedin: LinkedinLogo,
    facebook: FacebookLogo,
    instagram: InstagramLogo,
};

// Miniature 2x2 dark frosted OS folder icon previewing GitHub, LinkedIn, Facebook, and Instagram
export const ConnectFolderIcon = ({ size = 52, className = '' }) => {
    const mini = Math.round(size * 0.34);
    const glyph = Math.round(mini * 0.62);
    return (
        <span
            className={`grid grid-cols-2 place-items-center gap-1 rounded-[24%] border border-white/[0.16] bg-[#1b1c22]/85 p-1.5 shadow-icon backdrop-blur-xl ${className}`}
            style={{ width: size, height: size }}
            aria-hidden="true"
        >
            {socials.map((s) => {
                const Icon = iconMap[s.id];
                return (
                    <span
                        key={s.id}
                        className="grid place-items-center rounded-[5px] text-white"
                        style={{ width: mini, height: mini, backgroundColor: s.color }}
                    >
                        <Icon size={glyph} weight="fill" />
                    </span>
                );
            })}
        </span>
    );
};

// Native dark-graphite Connect folder popup with social profiles + Workshop/Classes booking CTA
export const ConnectFolderModal = ({ open, onClose, onHireMail, onViewWorkshops }) => {
    const reduce = useReducedMotion();

    useEffect(() => {
        if (!open) return;
        const onKey = (e) => {
            if (e.key === 'Escape') {
                e.stopPropagation();
                onClose();
            }
        };
        window.addEventListener('keydown', onKey, true);
        return () => window.removeEventListener('keydown', onKey, true);
    }, [open, onClose]);

    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.16 }}
                    onClick={onClose}
                    className="fixed inset-0 z-[1500] grid place-items-center bg-black/55 p-4 backdrop-blur-sm"
                    role="dialog"
                    aria-modal="true"
                    aria-label="Connect with Prajjwal"
                >
                    <motion.div
                        initial={reduce ? false : { opacity: 0, scale: 0.9, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 6 }}
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        onClick={(e) => e.stopPropagation()}
                        className="w-full max-w-md overflow-hidden rounded-2xl border border-white/[0.11] bg-base/96 shadow-window backdrop-blur-2xl"
                    >
                        <div className="flex items-center justify-between border-b border-hairline bg-[#25262b] px-5 py-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
                            <div>
                                <h2 className="text-base font-bold tracking-tight text-ink">Connect</h2>
                                <p className="text-xs text-muted">Choose how you would like to reach Prajjwal</p>
                            </div>
                            <button
                                type="button"
                                onClick={onClose}
                                aria-label="Close Connect folder"
                                className="grid h-7 w-7 place-items-center rounded-md bg-white/[0.08] text-sm font-bold text-ink transition hover:bg-[#e11d48] hover:text-white"
                            >
                                ×
                            </button>
                        </div>

                        <div className="p-5">
                            <ul className="grid grid-cols-2 gap-3" aria-label="Social profiles">
                                {socials.map((s) => {
                                    const Icon = iconMap[s.id];
                                    return (
                                        <li key={s.id}>
                                            <a
                                                href={s.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="group flex items-center gap-3 rounded-xl border border-hairline bg-[#26272d] p-3 transition hover:-translate-y-0.5 hover:border-white/20 hover:bg-[#2e3038]"
                                            >
                                                <span
                                                    className="grid h-10 w-10 shrink-0 place-items-center rounded-lg text-white shadow-sm ring-1 ring-white/10"
                                                    style={{ backgroundColor: s.color }}
                                                >
                                                    <Icon size={21} weight="fill" />
                                                </span>
                                                <span className="min-w-0 flex-1">
                                                    <span className="flex items-center gap-1 text-sm font-semibold text-ink">
                                                        {s.label}
                                                        <ArrowUpRight size={12} weight="bold" className="text-muted transition group-hover:text-ink" />
                                                    </span>
                                                    <span className="block truncate font-mono text-[11px] text-muted">{s.handle}</span>
                                                </span>
                                            </a>
                                        </li>
                                    );
                                })}
                            </ul>

                            <div className="mt-4 rounded-xl border border-hairline bg-mantle p-4">
                                <p className="text-sm font-semibold text-ink">
                                    Hire for Workshops, Orientations &amp; Classes
                                </p>
                                <p className="mt-0.5 text-xs leading-relaxed text-muted">
                                    Cybersecurity, Networking, Embedded Systems (ESP32/LoRa) &amp; C Programming.
                                </p>
                                <div className="mt-3 flex flex-wrap gap-2">
                                    <button
                                        type="button"
                                        onClick={onHireMail}
                                        className="os-btn-primary !py-1.5 text-xs"
                                    >
                                        <EnvelopeSimple size={15} weight="bold" /> Mail Me to Book
                                    </button>
                                    <button
                                        type="button"
                                        onClick={onViewWorkshops}
                                        className="os-btn-plain !py-1.5 text-xs"
                                    >
                                        <ChalkboardTeacher size={15} weight="bold" className="text-signal" /> View Sessions
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
