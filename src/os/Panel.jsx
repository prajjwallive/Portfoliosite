import React, { useEffect, useRef, useState } from 'react';
import { WifiHigh, SpeakerHigh, BatteryFull, CaretDown, ShareNetwork } from '@phosphor-icons/react';
import { profile } from '../data';
import AppIcon from './AppIcon';
import KaliLogo from './KaliLogo';

// Nepal time, refreshed every 15 seconds
export const useClock = () => {
    const format = () =>
        new Intl.DateTimeFormat('en-GB', {
            timeZone: 'Asia/Kathmandu',
            weekday: 'short',
            day: 'numeric',
            month: 'short',
            hour: '2-digit',
            minute: '2-digit',
            hour12: false,
        }).format(new Date()).replace(',', '');
    const [now, setNow] = useState(format);
    useEffect(() => {
        const id = setInterval(() => setNow(format()), 15000);
        return () => clearInterval(id);
    }, []);
    return now;
};

// Authentic dark smoked-glass OS top menu bar
const Panel = ({ apps, activeTitle, workspace, workspaces, occupied, onWorkspace, onOpen, onConnect }) => {
    const clock = useClock();
    const [menu, setMenu] = useState(false);
    const menuRef = useRef(null);

    useEffect(() => {
        if (!menu) return;
        const close = (e) => { if (!menuRef.current?.contains(e.target)) setMenu(false); };
        const esc = (e) => { if (e.key === 'Escape') setMenu(false); };
        document.addEventListener('pointerdown', close);
        document.addEventListener('keydown', esc);
        return () => { document.removeEventListener('pointerdown', close); document.removeEventListener('keydown', esc); };
    }, [menu]);

    const launch = (a) => { setMenu(false); onOpen(a.id); };

    return (
        <header className="absolute inset-x-0 top-0 z-[1000] grid h-8 grid-cols-[1fr_auto_1fr] items-center border-b border-white/[0.08] bg-[#141519]/82 px-2.5 text-[13px] font-medium text-ink backdrop-blur-2xl">
            <div className="flex items-center gap-2">
                <div className="relative" ref={menuRef}>
                    <button
                        onClick={() => setMenu((m) => !m)}
                        aria-expanded={menu}
                        aria-haspopup="menu"
                        className={`flex items-center gap-1.5 rounded-md px-2 py-0.5 font-semibold hover:bg-white/[0.08] ${menu ? 'bg-white/[0.10]' : ''}`}
                    >
                        <KaliLogo size={16} className="text-accent" />
                        Applications
                        <CaretDown size={11} weight="bold" className="text-muted" aria-hidden />
                    </button>
                    {menu && (
                        <ul role="menu" className="absolute left-0 top-8 w-56 rounded-xl border border-white/[0.10] bg-[#1d1e23]/96 p-1.5 shadow-window backdrop-blur-2xl">
                            {apps.map((a) => (
                                <li key={a.id} role="none">
                                    <button role="menuitem" onClick={() => launch(a)} className="flex w-full items-center gap-2.5 rounded-lg px-2 py-1.5 text-left text-ink hover:bg-white/[0.08]">
                                        <AppIcon app={a} size={22} />
                                        {a.label}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
                <nav className="flex items-center gap-1" aria-label="Workspaces">
                    {workspaces.map((w) => (
                        <button
                            key={w}
                            onClick={() => onWorkspace(w)}
                            aria-label={`Workspace ${w}`}
                            aria-current={w === workspace}
                            className={`h-6 min-w-6 rounded-md px-1.5 tabular-nums transition-colors ${w === workspace ? 'bg-accent text-white font-semibold' : occupied.includes(w) ? 'bg-white/[0.10] text-ink' : 'text-muted hover:bg-white/[0.07]'}`}
                        >
                            {w}
                        </button>
                    ))}
                </nav>
            </div>

            <p className="max-w-[40vw] truncate text-center font-semibold text-ink/95">{activeTitle}</p>

            <div className="flex items-center justify-end gap-3 text-ink">
                {onConnect && (
                    <button
                        type="button"
                        onClick={onConnect}
                        className="hidden items-center gap-1.5 rounded-md px-2 py-0.5 text-ink/90 hover:bg-white/[0.08] lg:inline-flex"
                    >
                        <ShareNetwork size={14} weight="bold" className="text-muted" aria-hidden /> Connect
                    </button>
                )}
                <span className="hidden items-center gap-1.5 text-muted sm:flex">
                    <span className="h-2 w-2 rounded-full bg-[#22c55e]" /> {profile.status}
                </span>
                <WifiHigh size={15} weight="bold" className="text-muted" aria-hidden />
                <SpeakerHigh size={15} weight="bold" className="text-muted" aria-hidden />
                <BatteryFull size={15} weight="bold" className="text-muted" aria-hidden />
                <time className="rounded-md bg-white/[0.07] px-2 py-0.5 tabular-nums font-medium">{clock}</time>
            </div>
        </header>
    );
};

export default Panel;
