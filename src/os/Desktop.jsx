import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { apps, getApp } from './registry';
import Window from './Window';
import Launcher from './Launcher';
import Panel from './Panel';
import Wallpaper from './Wallpaper';
import AppIcon from './AppIcon';

const WORKSPACES = [1, 2, 3, 4, 5];
const desktopIcons = ['about', 'projects', 'terminal', 'resume'].filter((id) => getApp(id));

// Cascade new windows and keep them on screen
const originFor = (app, k) => {
    const x = 96 + (k % 6) * 34;
    const y = 52 + (k % 6) * 30;
    return {
        x: Math.max(8, Math.min(x, window.innerWidth - app.size.w - 16)),
        y: Math.max(8, Math.min(y, window.innerHeight - app.size.h - 24)),
    };
};

const Desktop = () => {
    const areaRef = useRef(null);
    const [stack, setStack] = useState(['about']);          // open windows, last = front
    const [minimized, setMinimized] = useState([]);
    const [origins, setOrigins] = useState(() => ({ about: originFor(getApp('about'), 0) }));
    const [opened, setOpened] = useState(1);
    const [workspace, setWorkspace] = useState(1);
    const [wsOf, setWsOf] = useState({ about: 1 });   // window id -> workspace

    const focus = useCallback((id) => {
        setStack((s) => (s[s.length - 1] === id ? s : [...s.filter((x) => x !== id), id]));
    }, []);

    const openApp = useCallback((id) => {
        const app = getApp(id);
        if (!app) return;
        if (app.href) { window.open(app.href, '_blank', 'noopener'); return; }

        if (!stack.includes(id)) {
            setOrigins((o) => ({ ...o, [id]: originFor(app, opened) }));
            setOpened((n) => n + 1);
            setWsOf((w) => ({ ...w, [id]: workspace }));
        } else {
            setWorkspace(wsOf[id] || 1);   // already open elsewhere: jump to it
        }
        setMinimized((m) => m.filter((x) => x !== id));
        setStack((s) => [...s.filter((x) => x !== id), id]);
    }, [stack, opened, workspace, wsOf]);

    const close = (id) => {
        setStack((s) => s.filter((x) => x !== id));
        setMinimized((m) => m.filter((x) => x !== id));
    };

    const minimize = (id) => {
        setMinimized((m) => [...m, id]);
        setStack((s) => [id, ...s.filter((x) => x !== id)]);
    };

    const onWs = stack.filter((id) => (wsOf[id] || 1) === workspace);
    const visible = onWs.filter((id) => !minimized.includes(id));
    const frontId = visible[visible.length - 1];

    // Esc closes the front window, unless the user is typing
    useEffect(() => {
        const onKey = (e) => {
            if (e.key !== 'Escape' || !frontId) return;
            if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
            close(frontId);
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [frontId]);

    return (
        <div className="fixed inset-0 overflow-hidden select-none">
            <Wallpaper />
            <Panel
                apps={apps}
                activeTitle={frontId ? getApp(frontId).title : 'prajjwal@kali'}
                workspace={workspace}
                workspaces={WORKSPACES}
                occupied={[...new Set(stack.map((id) => wsOf[id] || 1))]}
                onWorkspace={setWorkspace}
                onOpen={openApp}
            />

            <div ref={areaRef} className="absolute inset-x-0 top-8 bottom-0">
                {/* Wallpaper greeting, sits behind every window */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="pointer-events-none absolute bottom-16 right-36 hidden xl:block max-w-sm 2xl:max-w-xl text-right text-ink"
                >
                    <p className="text-lg font-semibold text-muted">Hi, I'm</p>
                    <h1 className="text-6xl 2xl:text-8xl font-extrabold tracking-[-0.04em] leading-[0.95]">Prajjwal Adhikari</h1>
                    <p className="mt-4 text-lg 2xl:text-xl font-medium text-ink">
                        IoT engineer building LoRa trackers, ESP32 products and network tools.
                    </p>
                    <p className="mt-5 inline-flex items-center gap-4 text-sm font-semibold text-muted">
                        <span>7 honours</span>
                        <span className="h-1 w-1 rounded-full bg-muted" />
                        <span>8 projects</span>
                        <span className="h-1 w-1 rounded-full bg-muted" />
                        <span>Chitwan, Nepal</span>
                    </p>
                </motion.div>

                {/* Desktop shortcuts */}
                <ul className="absolute right-4 top-4 grid gap-3">
                    {desktopIcons.map((id) => {
                        const app = getApp(id);
                        return (
                            <li key={id}>
                                <button
                                    onClick={() => openApp(id)}
                                    className="group flex w-24 flex-col items-center gap-1.5 rounded-lg p-2 hover:bg-surface focus-visible:bg-surface"
                                >
                                    <AppIcon app={app} size={56} className="transition-transform group-hover:scale-105" />
                                    <span className="rounded px-1.5 text-xs font-semibold text-ink">
                                        {app.href ? `${app.label}.pdf` : app.label}
                                    </span>
                                </button>
                            </li>
                        );
                    })}
                </ul>

                {/* Draggable fastfetch-style widget */}
                <motion.aside
                    drag
                    dragConstraints={areaRef}
                    dragMomentum={false}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, type: 'spring', stiffness: 200, damping: 20 }}
                    className="absolute bottom-6 left-24 hidden w-72 cursor-grab rounded-lg bg-mantle p-4 font-mono text-[12px] leading-relaxed shadow-window active:cursor-grabbing lg:block"
                >
                    <p className="font-bold text-accent">guest@kali</p>
                    <dl className="mt-2 grid grid-cols-[4.5rem_1fr] gap-y-0.5">
                        <dt className="text-[#5c9dff]">OS</dt><dd>Kali GNU/Linux Rolling x86_64</dd>
                        <dt className="text-[#5c9dff]">WM</dt><dd>xfwm4</dd>
                        <dt className="text-[#5c9dff]">Shell</dt><dd>zsh 5.9</dd>
                        <dt className="text-[#5c9dff]">Host</dt><dd>Chitwan, Nepal</dd>
                        <dt className="text-[#5c9dff]">Stack</dt><dd>ESP32, LoRa, Python, C</dd>
                    </dl>
                    <p className="mt-3 text-muted">
                        Super+click a workspace to switch. Open Terminal and run <span className="text-[#4ade80]">help</span> or <span className="text-[#4ade80]">sudo hire prajjwal</span>.
                    </p>
                </motion.aside>

                <AnimatePresence>
                    {onWs.map((id) => {
                        const app = getApp(id);
                        return (
                            <Window
                                key={id}
                                app={app}
                                zIndex={10 + stack.indexOf(id)}
                                focused={id === frontId}
                                minimized={minimized.includes(id)}
                                origin={origins[id] || originFor(app, 0)}
                                constraintsRef={areaRef}
                                onFocus={() => focus(id)}
                                onClose={() => close(id)}
                                onMinimize={() => minimize(id)}
                                openApp={openApp}
                            />
                        );
                    })}
                </AnimatePresence>

                <Launcher apps={apps} openIds={stack} onOpen={openApp} />
            </div>
        </div>
    );
};

export default Desktop;
