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

// XFCE-style top panel: Applications menu and workspaces left, window title centre, status right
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
        <header className="absolute inset-x-0 top-0 z-[1000] grid h-8 grid-cols-[1fr_auto_1fr] items-center border-b border-hairline bg-mantle/90 px-2 text-[13px] font-medium backdrop-blur-md">
            <div className="flex items-center gap-2">
                <div className="relative" ref={menuRef}>
                    <button
                        onClick={() => setMenu((m) => !m)}
                        aria-expanded={menu}
                        aria-haspopup="menu"
                        className={`flex items-center gap-1.5 rounded-md px-2 py-0.5 font-semibold hover:bg-surface ${menu ? 'bg-surface' : ''}`}
                    >
                        <KaliLogo size={17} className="text-accent" />
                        Applications
                        <CaretDown size={11} weight="bold" aria-hidden />
                    </button>
                    {menu && (
                        <ul role="menu" className="absolute left-0 top-8 w-56 rounded-md bg-base p-1.5 shadow-window">
                            {apps.map((a) => (
                                <li key={a.id} role="none">
                                    <button role="menuitem" onClick={() => launch(a)} className="flex w-full items-center gap-2.5 rounded px-2 py-1.5 text-left hover:bg-surface">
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
                            className={`h-6 min-w-6 rounded-md px-1.5 tabular-nums ${w === workspace ? 'bg-accent text-crust' : occupied.includes(w) ? 'bg-surface text-ink' : 'text-muted hover:bg-surface'}`}
                        >
                            {w}
                        </button>
                    ))}
                </nav>
            </div>

            <p className="max-w-[40vw] truncate text-center font-semibold">{activeTitle}</p>

            <div className="flex items-center justify-end gap-3">
                {onConnect && (
                    <button
                        type="button"
                        onClick={onConnect}
                        className="hidden items-center gap-1 rounded-md px-2 py-0.5 text-ink hover:bg-surface lg:inline-flex"
                    >
                        <ShareNetwork size={14} weight="bold" className="text-signal" aria-hidden /> Connect
                    </button>
                )}
                <span className="hidden items-center gap-1.5 sm:flex">
                    <span className="h-2 w-2 rounded-full bg-[#34d399]" /> {profile.status}
                </span>
                <WifiHigh size={16} weight="bold" aria-hidden />
                <SpeakerHigh size={16} weight="bold" aria-hidden />
                <BatteryFull size={16} weight="bold" aria-hidden />
                <time className="rounded-md bg-surface px-2 py-0.5 tabular-nums">{clock}</time>
            </div>
        </header>
    );
};

export default Panel;
