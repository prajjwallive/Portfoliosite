import React from 'react';
import AppIcon from './AppIcon';

// Smoked dark-glass OS dock with subtle active-app indicator bar
const Item = ({ app, isOpen, onOpen }) => (
    <li className="relative">
        {isOpen && <span className="absolute -left-2 top-2.5 h-7 w-1 rounded-r-full bg-accent" aria-hidden />}
        <button onClick={onOpen} className="group relative block rounded-xl p-1 transition hover:bg-white/[0.09]" aria-label={`Open ${app.label}`}>
            <AppIcon app={app} size={42} />
            <span className="pointer-events-none absolute left-full top-1/2 ml-3 -translate-y-1/2 whitespace-nowrap rounded-lg border border-white/[0.10] bg-[#17181c]/95 px-2.5 py-1 text-xs font-medium text-ink opacity-0 shadow-window transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                {app.label}
            </span>
        </button>
    </li>
);

const Launcher = ({ apps, openIds, onOpen }) => {
    const windowApps = apps.filter((a) => !a.href);
    const links = apps.filter((a) => a.href);
    return (
        <nav className="absolute left-2.5 top-1/2 z-[900] -translate-y-1/2" aria-label="Launcher">
            <ul className="flex flex-col gap-1 rounded-2xl border border-white/[0.11] bg-[#18191e]/78 p-1.5 shadow-dock backdrop-blur-2xl">
                {windowApps.map((a) => (
                    <Item key={a.id} app={a} isOpen={openIds.includes(a.id)} onOpen={() => onOpen(a.id)} />
                ))}
                {links.length > 0 && <li className="mx-2 h-px bg-hairline" aria-hidden />}
                {links.map((a) => (
                    <Item key={a.id} app={a} isOpen={false} onOpen={() => onOpen(a.id)} />
                ))}
            </ul>
        </nav>
    );
};

export default Launcher;
