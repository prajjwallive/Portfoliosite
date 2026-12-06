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

// Phone layout: clean app grid including Connect social folder & Flappy Packet game, full-screen app sheets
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
                <div className="flex items-center justify-between px-2 text-sm font-semibold text-white [text-shadow:0_1px_3px_rgba(0,0,0,0.4)]">
                    <span className="tabular-nums">{time}</span>
                    <span className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-[#34d399]" /> {profile.status}
                    </span>
                </div>

                <motion.section
                    initial={reduce ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass mt-5 rounded-2xl border border-hairline p-4 shadow-window"
                >
                    <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-signal">
                        <KaliLogo size={14} className="text-accent" />
                        Cybersecurity · Networking · Embedded
                    </p>
                    <h1 className="mt-1 text-2xl font-bold tracking-tight">{profile.name}</h1>
                    <p className="text-sm text-muted">Assistant Lecturer at United Technical College.</p>
                </motion.section>

                {/* App grid including the Connect folder and Flappy Packet */}
                <ul className="mt-6 grid grid-cols-4 gap-x-3 gap-y-5">
                    <li>
                        <button onClick={() => setConnectOpen(true)} className="flex w-full flex-col items-center gap-1.5 active:scale-90 transition-transform">
                            <ConnectFolderIcon size={56} />
                            <span className="text-[11px] font-medium text-white [text-shadow:0_1px_3px_rgba(0,0,0,0.7)]">Connect</span>
                        </button>
                    </li>
                    {gridApps.map((app, i) => (
                        <motion.li
                            key={app.id}
                            initial={reduce ? false : { opacity: 0, scale: 0.7 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.06 + i * 0.04, type: 'spring', stiffness: 260, damping: 20 }}
                        >
                            <button onClick={() => openApp(app.id)} className="flex w-full flex-col items-center gap-1.5 active:scale-90 transition-transform">
                                <AppIcon app={app} size={56} />
                                <span className="truncate max-w-full text-[11px] font-medium text-white [text-shadow:0_1px_3px_rgba(0,0,0,0.7)]">{app.label}</span>
                            </button>
                        </motion.li>
                    ))}
                </ul>

                {/* Workshops & classes booking card */}
                <motion.div
                    initial={reduce ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="mt-6"
                >
                    <button onClick={() => openApp('mail')} className="glass w-full rounded-2xl border border-accent/30 p-4 text-left shadow-window active:scale-[0.98] transition-transform">
                        <p className="flex items-center gap-2 font-mono text-[11px] font-semibold text-signal">
                            <span className="h-2 w-2 rounded-full bg-[#34d399]" /> Hire for Workshops &amp; Classes
                        </p>
                        <p className="mt-1 text-sm font-semibold leading-snug">
                            Workshops, orientation &amp; intro sessions, and classes in Cybersecurity, Networking, C &amp; Embedded Systems.
                        </p>
                        <p className="mt-1.5 text-xs font-semibold text-accent">Tap to mail &amp; book a session</p>
                    </button>
                </motion.div>

                <ul className="glass mt-auto grid grid-cols-4 gap-4 rounded-[26px] border border-hairline p-3 shadow-dock">
                    {dockIds.map((id) => (
                        <li key={id} className="grid place-items-center">
                            <button onClick={() => openApp(id)} aria-label={`Open ${getApp(id).label}`} className="active:scale-90 transition-transform">
                                <AppIcon app={getApp(id)} size={54} />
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
                        <div className="flex h-12 shrink-0 items-center border-b border-hairline bg-mantle/95 px-2 backdrop-blur-xl">
                            <button onClick={() => setOpenId(null)} className="flex items-center gap-0.5 px-2 font-medium text-accent">
                                <CaretLeft size={20} weight="bold" /> Home
                            </button>
                            <p className="pointer-events-none absolute inset-x-0 text-center font-semibold">{active.title}</p>
                        </div>
                        <div className="min-h-0 flex-1">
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
