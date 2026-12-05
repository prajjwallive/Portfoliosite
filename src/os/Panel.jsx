import React, { useEffect, useState } from 'react';
import { WifiHigh, SpeakerHigh, BatteryFull } from '@phosphor-icons/react';
import { profile } from '../data';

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

// Waybar-style top panel: workspaces left, window title centre, status right
const Panel = ({ activeTitle, workspace, workspaces, occupied, onWorkspace, onOpen }) => {
    const clock = useClock();

    return (
        <header className="absolute inset-x-0 top-0 z-[1000] grid h-8 grid-cols-[1fr_auto_1fr] items-center bg-mantle px-2 text-[13px] font-medium">
            <nav className="flex items-center gap-1" aria-label="Workspaces">
                <button onClick={() => onOpen('about')} className="mr-1 rounded-md px-2 py-0.5 font-black text-accent hover:bg-surface" aria-label="About Prajjwal">pa</button>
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

            <p className="max-w-[40vw] truncate text-center font-semibold">{activeTitle}</p>

            <div className="flex items-center justify-end gap-3">
                <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hidden rounded-md px-1.5 py-0.5 text-muted hover:bg-surface hover:text-ink lg:block">GitHub</a>
                {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hidden rounded-md px-1.5 py-0.5 text-muted hover:bg-surface hover:text-ink lg:block">LinkedIn</a>}
                <span className="hidden items-center gap-1.5 sm:flex">
                    <span className="h-2 w-2 rounded-full bg-[#a6e3a1]" /> {profile.status}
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
