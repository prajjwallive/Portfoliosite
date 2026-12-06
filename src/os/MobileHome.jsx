import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { CaretLeft } from '@phosphor-icons/react';
import { apps, getApp } from './registry';
import Wallpaper from './Wallpaper';
import AppIcon from './AppIcon';
import KaliLogo from './KaliLogo';
import { ConnectFolderIcon, ConnectFolderModal } from './ConnectFolder';
import { profile } from '../data';

const dockIds = ['about', 'workshops', 'mail', 'terminal'];

const useShortTime = () => {
    const [t] = useState(() =>
        new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kathmandu', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date())
    );
    return t;
};

// Phone layout: dark smoked-glass OS cards over twilight Annapurna I wallpaper
const MobileHome = () => {
    const reduce = useReducedMotion();
    const [openId, setOpenId] = useState(null);
    const [connectOpen, setConnectOpen] = useState(false);
    const time = useShortTime();

    const openApp = (id) => {
        const app = getApp(id);
        if (app?.href) { window.open(app.href, '_blank', 'noopener'); return; }
        setOpenId(id);
    };

    const active = openId ? getApp(openId) : null;
    const Content = active?.component;
    const gridApps = apps.filter((a) => !dockIds.includes(a.id));

    return (
        <div className="fixed inset-0 overflow-hidden">
            <Wallpaper />

            <div className="os-scroll relative flex h-full flex-col px-5 pt-3 pb-4">
                <div className="flex items-center justify-between px-2 text-xs font-semibold text-white [text-shadow:0_1px_3px_rgba(0,0,0,0.6)]">
                    <span className="tabular-nums">{time}</span>
                    <span className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-[#22c55e]" /> {profile.status}
                    </span>
                </div>

                <motion.section
                    initial={reduce ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 rounded-2xl border border-white/[0.11] bg-[#16171b]/82 p-4 text-ink shadow-window backdrop-blur-2xl"
                >
                    <p className="inline-flex items-center gap-1.5 text-xs font-medium text-muted">
                        <KaliLogo size={14} className="text-accent" />
                        Cybersecurity · Networking · Embedded
                    </p>
                    <h1 className="mt-1 text-2xl font-bold tracking-tight">{profile.name}</h1>
                    <p className="text-sm text-signal">Assistant Lecturer at United Technical College</p>
                </motion.section>

                {/* App grid including the Connect folder and Flappy Packet */}
                <ul className="mt-5 grid grid-cols-4 gap-x-3 gap-y-4">
                    <li>
                        <button onClick={() => setConnectOpen(true)} className="flex w-full flex-col items-center gap-1.5 active:scale-95 transition-transform">
                            <ConnectFolderIcon size={54} />
                            <span className="rounded-md bg-black/50 px-1.5 py-0.5 text-[11px] font-medium text-[#f3f4f6] backdrop-blur-md">Connect</span>
                        </button>
                    </li>
                    {gridApps.map((app, i) => (
                        <motion.li
                            key={app.id}
                            initial={reduce ? false : { opacity: 0, scale: 0.85 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.05 + i * 0.03, type: 'spring', stiffness: 260, damping: 22 }}
                        >
                            <button onClick={() => openApp(app.id)} className="flex w-full flex-col items-center gap-1.5 active:scale-95 transition-transform">
                                <AppIcon app={app} size={54} />
                                <span className="max-w-full truncate rounded-md bg-black/50 px-1.5 py-0.5 text-[11px] font-medium text-[#f3f4f6] backdrop-blur-md">{app.label}</span>
                            </button>
                        </motion.li>
                    ))}
                </ul>

                {/* Workshops & classes booking card */}
                <motion.div
                    initial={reduce ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.18 }}
                    className="mt-5"
                >
                    <button onClick={() => openApp('mail')} className="w-full rounded-2xl border border-white/[0.11] bg-[#16171b]/82 p-4 text-left text-ink shadow-window backdrop-blur-2xl active:scale-[0.98] transition-transform">
                        <p className="flex items-center gap-2 text-xs font-medium text-muted">
                            <span className="h-2 w-2 rounded-full bg-[#22c55e]" /> Hire for Workshops &amp; Classes
                        </p>
                        <p className="mt-1 text-sm font-semibold leading-snug text-ink">
                            Workshops, orientation &amp; intro sessions, and classes in Cybersecurity, Networking, C &amp; Embedded Systems.
                        </p>
                        <p className="mt-1.5 text-xs font-semibold text-signal">Tap to mail &amp; book a session</p>
                    </button>
                </motion.div>

                <ul className="mt-auto grid grid-cols-4 gap-4 rounded-[26px] border border-white/[0.12] bg-[#16171b]/80 p-3 shadow-dock backdrop-blur-2xl">
                    {dockIds.map((id) => (
                        <li key={id} className="grid place-items-center">
                            <button onClick={() => openApp(id)} aria-label={`Open ${getApp(id).label}`} className="active:scale-90 transition-transform">
                                <AppIcon app={getApp(id)} size={52} />
                            </button>
                        </li>
                    ))}
                </ul>
            </div>

            <AnimatePresence>
                {active && (
                    <motion.div
                        key={active.id}
                        initial={reduce ? { opacity: 0 } : { y: '100%' }}
                        animate={reduce ? { opacity: 1 } : { y: 0 }}
                        exit={reduce ? { opacity: 0 } : { y: '100%' }}
                        transition={{ type: 'spring', stiffness: 320, damping: 34 }}
                        className="fixed inset-0 z-50 flex flex-col bg-base"
                        role="dialog"
                        aria-label={active.title}
                    >
                        <div className="flex h-12 shrink-0 items-center border-b border-hairline bg-[#25262b] px-2">
                            <button onClick={() => setOpenId(null)} className="flex items-center gap-0.5 px-2 font-semibold text-signal">
                                <CaretLeft size={20} weight="bold" /> Home
                            </button>
                            <p className="pointer-events-none absolute inset-x-0 text-center font-semibold text-ink">{active.title}</p>
                        </div>
                        <div className="min-h-0 flex-1 bg-base">
                            <Content openApp={openApp} />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <ConnectFolderModal
                open={connectOpen}
                onClose={() => setConnectOpen(false)}
                onHireMail={() => { setConnectOpen(false); openApp('mail'); }}
                onViewWorkshops={() => { setConnectOpen(false); openApp('workshops'); }}
            />
        </div>
    );
};

export default MobileHome;
