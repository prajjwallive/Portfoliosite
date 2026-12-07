import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { EnvelopeSimple, ShareNetwork } from '@phosphor-icons/react';
import { apps, getApp } from './registry';
import Window from './Window';
import Launcher from './Launcher';
import Panel from './Panel';
import Wallpaper from './Wallpaper';
import AppIcon from './AppIcon';
import KaliLogo from './KaliLogo';
import { ConnectFolderIcon, ConnectFolderModal } from './ConnectFolder';

const WORKSPACES = [1, 2, 3, 4, 5];

// Single-column right-edge desktop icons; every icon is freely draggable on the desktop
const DESKTOP_ITEMS = [
    { kind: 'app', id: 'about' },
    { kind: 'app', id: 'workshops' },
    { kind: 'connect', id: 'connect', label: 'Connect' },
    { kind: 'app', id: 'game' },
    { kind: 'app', id: 'snake' },
    { kind: 'app', id: 'projects' },
];

// Draggable desktop shortcut that distinguishes a drag from a click
const DraggableDesktopIcon = ({ constraintsRef, top, label, icon, onActivate }) => {
    const draggedRef = useRef(false);

    return (
        <motion.div
            drag
            dragConstraints={constraintsRef}
            dragMomentum={false}
            dragElastic={0.04}
            onDragStart={() => { draggedRef.current = true; }}
            onDragEnd={() => { setTimeout(() => { draggedRef.current = false; }, 0); }}
            style={{ top, right: 16 }}
            whileDrag={{ scale: 1.06, zIndex: 40 }}
            className="absolute z-[5] w-28 cursor-grab active:cursor-grabbing"
        >
            <button
                type="button"
                onClick={() => { if (!draggedRef.current) onActivate(); }}
                className="group flex w-full flex-col items-center gap-1.5 rounded-xl p-1.5 transition hover:bg-white/[0.10] focus-visible:bg-white/[0.14]"
            >
                {icon}
                <span className="max-w-full truncate rounded-md border border-white/[0.08] bg-black/50 px-2 py-0.5 text-center text-[11px] font-medium text-[#f3f4f6] backdrop-blur-md">
                    {label}
                </span>
            </button>
        </motion.div>
    );
};

// Cascade new windows and keep them on screen
const originFor = (app, k) => {
    const x = 96 + (k % 6) * 34;
    const y = 40 + (k % 6) * 26;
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
    const [connectOpen, setConnectOpen] = useState(false);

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

    // Esc closes the front window, unless the user is typing or Connect folder is open
    useEffect(() => {
        const onKey = (e) => {
            if (e.key !== 'Escape' || !frontId || connectOpen) return;
            if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
            close(frontId);
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [frontId, connectOpen]);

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
                onConnect={() => setConnectOpen(true)}
            />

            <div ref={areaRef} className="absolute inset-x-0 top-8 bottom-0">
                {/* Smoked dark-glass desktop identity card, cleanly separated from right-edge icons */}
                <motion.section
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute bottom-7 right-40 hidden w-[25.5rem] rounded-2xl border border-white/[0.10] bg-[#16171b]/82 p-5 text-left text-ink shadow-window backdrop-blur-2xl xl:block"
                >
                    <p className="inline-flex items-center gap-1.5 text-xs font-medium text-muted">
                        <KaliLogo size={14} className="text-accent" />
                        Cybersecurity · Networking · Embedded Systems
                    </p>
                    <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-ink">
                        Prajjwal Adhikari
                    </h1>
                    <p className="mt-0.5 text-sm font-medium text-signal">
                        Assistant Lecturer at United Technical College
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-muted">
                        Available for hands-on workshops, college orientation &amp; intro sessions, and technical classes in Cybersecurity, Networking, C, and Embedded IoT.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                        <button onClick={() => openApp('mail')} className="os-btn-primary !py-1.5 text-xs">
                            <EnvelopeSimple size={15} weight="bold" /> Mail for Workshops &amp; Classes
                        </button>
                        <button onClick={() => setConnectOpen(true)} className="os-btn-plain !py-1.5 text-xs">
                            <ShareNetwork size={15} weight="bold" className="text-muted" /> Connect
                        </button>
                    </div>
                </motion.section>

                {/* Movable desktop icons in a single right-hand column */}
                {DESKTOP_ITEMS.map((item, idx) => {
                    const top = 16 + idx * 96;
                    if (item.kind === 'connect') {
                        return (
                            <DraggableDesktopIcon
                                key={item.id}
                                constraintsRef={areaRef}
                                top={top}
                                label={item.label}
                                icon={<ConnectFolderIcon size={52} className="transition-transform group-hover:scale-105" />}
                                onActivate={() => setConnectOpen(true)}
                            />
                        );
                    }
                    const app = getApp(item.id);
                    if (!app) return null;
                    return (
                        <DraggableDesktopIcon
                            key={app.id}
                            constraintsRef={areaRef}
                            top={top}
                            label={app.href ? `${app.label}.pdf` : app.label}
                            icon={<AppIcon app={app} size={52} className="transition-transform group-hover:scale-105" />}
                            onActivate={() => openApp(app.id)}
                        />
                    );
                })}

                {/* Draggable smoked-glass system info widget */}
                <motion.aside
                    drag
                    dragConstraints={areaRef}
                    dragMomentum={false}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, type: 'spring', stiffness: 220, damping: 24 }}
                    className="absolute bottom-7 left-24 hidden w-72 cursor-grab rounded-xl border border-white/[0.10] bg-[#16171b]/82 p-4 font-mono text-[12px] leading-relaxed text-ink shadow-window backdrop-blur-2xl active:cursor-grabbing lg:block"
                >
                    <p className="flex items-center gap-2 font-bold text-ink">
                        <KaliLogo size={15} className="text-accent" />
                        prajjwal@kali
                    </p>
                    <dl className="mt-2 grid grid-cols-[4.2rem_1fr] gap-y-0.5">
                        <dt className="text-signal">OS</dt><dd>Kali GNU/Linux Rolling</dd>
                        <dt className="text-signal">Role</dt><dd>Asst. Lecturer · UTEC</dd>
                        <dt className="text-signal">Field</dt><dd>CyberSec · Net · Embedded</dd>
                        <dt className="text-signal">Hire</dt><dd>Workshops · Intros · Classes</dd>
                    </dl>
                    <p className="mt-2.5 text-[11px] text-muted">
                        Drag any desktop icon to move it. Try <span className="text-ink">Flappy Packet</span> or open Terminal.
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

            <ConnectFolderModal
                open={connectOpen}
                onClose={() => setConnectOpen(false)}
                onHireMail={() => { setConnectOpen(false); openApp('mail'); }}
                onViewWorkshops={() => { setConnectOpen(false); openApp('workshops'); }}
            />
        </div>
    );
};

export default Desktop;
