import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { CaretLeft } from '@phosphor-icons/react';
import { apps, getApp } from './registry';
import Wallpaper from './Wallpaper';
import AppIcon from './AppIcon';
import { profile } from '../data';

const dockIds = ['about', 'projects', 'mail', 'terminal'];

const useShortTime = () => {
    const [t] = useState(() =>
        new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kathmandu', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date())
    );
    return t;
};

// Phone layout: home screen of icons, apps open as full-screen sheets
const MobileHome = () => {
    const reduce = useReducedMotion();
    const [openId, setOpenId] = useState(null);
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

            <div className="relative flex h-full flex-col px-5 pt-3 pb-4">
                <div className="flex items-center justify-between px-2 text-sm font-semibold text-white [text-shadow:0_1px_3px_rgba(0,0,0,0.4)]">
                    <span className="tabular-nums">{time}</span>
                    <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-[#28C840]" /> Open to work</span>
                </div>

                <motion.section
                    initial={reduce ? false : { opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass mt-6 rounded-3xl p-5 shadow-window"
                >
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted">Hello, I'm</p>
                    <h1 className="text-2xl font-bold tracking-tight">{profile.name}</h1>
                    <p className="text-sm text-muted">{profile.role} building web apps, smart contracts and LoRa devices.</p>
                </motion.section>

                <ul className="mt-7 grid grid-cols-4 gap-x-4 gap-y-6">
                    {gridApps.map((app, i) => (
                        <motion.li
                            key={app.id}
                            initial={reduce ? false : { opacity: 0, scale: 0.6 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.1 + i * 0.05, type: 'spring', stiffness: 260, damping: 18 }}
                        >
                            <button onClick={() => openApp(app.id)} className="flex w-full flex-col items-center gap-1.5 active:scale-90 transition-transform">
                                <AppIcon app={app} size={60} />
                                <span className="text-[11px] font-medium text-white [text-shadow:0_1px_3px_rgba(0,0,0,0.6)]">{app.label}</span>
                            </button>
                        </motion.li>
                    ))}
                </ul>

                {/* Info widgets */}
                <motion.div
                    initial={reduce ? false : { opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="mt-7 grid grid-cols-2 gap-3"
                >
                    <button onClick={() => openApp('trophies')} className="glass rounded-3xl p-4 text-left shadow-window active:scale-95 transition-transform">
                        <p className="text-4xl font-extrabold tracking-tight">7</p>
                        <p className="mt-1 text-sm font-semibold leading-tight">Honours</p>
                        <p className="text-xs text-muted">hackathons and awards</p>
                    </button>
                    <button onClick={() => openApp('projects')} className="glass rounded-3xl p-4 text-left shadow-window active:scale-95 transition-transform">
                        <p className="text-4xl font-extrabold tracking-tight">8</p>
                        <p className="mt-1 text-sm font-semibold leading-tight">Projects built</p>
                        <p className="text-xs text-muted">IoT, LoRa, security</p>
                    </button>
                    <button onClick={() => openApp('mail')} className="glass col-span-2 rounded-3xl p-4 text-left shadow-window active:scale-[0.98] transition-transform">
                        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-muted">
                            <span className="h-2 w-2 rounded-full bg-[#28C840]" /> Currently
                        </p>
                        <p className="mt-1 font-semibold leading-snug">Assistant Lecturer at United Technical College, teaching Network & Cyber Security.</p>
                        <p className="mt-1 text-sm text-accent font-semibold">Tap to send a message</p>
                    </button>
                </motion.div>

                <ul className="glass mt-auto grid grid-cols-4 gap-4 rounded-[28px] p-3 shadow-dock">
                    {dockIds.map((id) => (
                        <li key={id} className="grid place-items-center">
                            <button onClick={() => openApp(id)} aria-label={`Open ${getApp(id).label}`} className="active:scale-90 transition-transform">
                                <AppIcon app={getApp(id)} size={58} />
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
                        className="fixed inset-0 z-50 flex flex-col bg-[#15161A]"
                        role="dialog"
                        aria-label={active.title}
                    >
                        <div className="flex h-12 shrink-0 items-center border-b border-hairline bg-[#1E1F24]/85 px-2 backdrop-blur-xl">
                            <button onClick={() => setOpenId(null)} className="flex items-center gap-0.5 px-2 text-accent font-medium">
                                <CaretLeft size={20} weight="bold" /> Home
                            </button>
                            <p className="absolute inset-x-0 text-center font-semibold pointer-events-none">{active.title}</p>
                        </div>
                        <div className="min-h-0 flex-1">
                            <Content openApp={openApp} />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default MobileHome;
