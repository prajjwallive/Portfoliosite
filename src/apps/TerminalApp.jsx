import React, { useEffect, useRef, useState } from 'react';
import { profile, projects, wins, experiences, skillGroups, offerings } from '../data';

const TOP = '┌──(guest㉿kali)-[~]';
const BOTTOM = '└─$';

const commands = ['help', 'whoami', 'about', 'workshops', 'hire', 'projects', 'project', 'wins', 'experience', 'skills', 'contact', 'nmap', 'resume', 'github', 'linkedin', 'facebook', 'instagram', 'open', 'date', 'echo', 'clear', 'sudo'];
const apps = ['about', 'workshops', 'projects', 'trophies', 'experience', 'skills', 'game', 'snake', 'mail'];

const help = [
    ['whoami', 'who is this guy'],
    ['about', 'short bio'],
    ['workshops', 'workshops, orientations & classes'],
    ['projects', 'list projects'],
    ['project <n>', 'details for project n'],
    ['wins', 'honours and awards'],
    ['experience', 'work history'],
    ['skills', 'toolkit'],
    ['contact', 'social links & booking'],
    ['nmap', 'scan my open ports (skills)'],
    ['open <app>', `open a window (${apps.join(', ')})`],
    ['clear', 'clear the screen'],
];

// A small interactive shell that reads from the same portfolio data
const TerminalApp = ({ openApp }) => {
    const [lines, setLines] = useState([
        { text: 'Kali GNU/Linux terminal (zsh). Type "help" to see what I can do.', tone: 'dim' },
    ]);
    const [input, setInput] = useState('');
    const [history, setHistory] = useState([]);
    const [cursor, setCursor] = useState(-1);
    const inputRef = useRef(null);
    const bottomRef = useRef(null);

    useEffect(() => { bottomRef.current?.scrollIntoView({ block: 'end' }); }, [lines]);

    const run = (raw) => {
        const [cmd, ...args] = raw.trim().split(/\s+/);
        const arg = args.join(' ');
        const out = [];
        const say = (text, tone) => out.push({ text, tone });

        switch ((cmd || '').toLowerCase()) {
            case '':
                break;
            case 'help':
                help.forEach(([c, d]) => say(`  ${c.padEnd(14)} ${d}`));
                break;
            case 'whoami':
                say(`${profile.name} — ${profile.role} (${profile.focus})`, 'hi');
                break;
            case 'about':
                profile.bio.forEach((p) => say(p));
                break;
            case 'workshops':
            case 'hire':
                say('Available for hire:', 'hi');
                offerings.forEach((o) => {
                    say(`  * ${o.title} [${o.tag}]`, 'hi');
                    say(`    ${o.topics.join(', ')}`);
                });
                say('Run "open workshops" or "open mail" to book a session.', 'dim');
                break;
            case 'projects':
                projects.forEach((p, i) => say(`  ${String(i + 1).padStart(2)}  ${p.title.padEnd(32)} [${p.category}]`));
                say('Run "project <n>" for details.', 'dim');
                break;
            case 'project': {
                const p = projects[Number(arg) - 1];
                if (!p) { say(`project: no project "${arg}". Try 1-${projects.length}.`, 'err'); break; }
                say(p.title, 'hi');
                say(p.description);
                say(`stack: ${p.tags.join(', ')}`, 'dim');
                if (p.link) say(`link:  ${p.link}`, 'link');
                break;
            }
            case 'wins':
                wins.forEach((w) => say(`  ${w.badge.padEnd(15)} ${w.event}`));
                break;
            case 'experience':
                experiences.forEach((e) => {
                    say(`${e.period}  ${e.role}, ${e.company}`, 'hi');
                    e.description.forEach((d) => say(`  - ${d}`));
                });
                break;
            case 'skills':
                skillGroups.forEach((g) => say(`  ${g.title.padEnd(16)} ${g.skills.join(', ')}`));
                break;
            case 'nmap':
                say('Starting Nmap scan on prajjwal.local', 'dim');
                say('PORT        STATE  SERVICE');
                skillGroups.forEach((g, i) => say(`${String([22, 80, 443, 1883, 8080, 31337][i % 6] + '/tcp').padEnd(11)} open   ${g.title.toLowerCase().replace(/[^a-z]+/g, '-')}: ${g.skills.join(', ')}`));
                say(`Nmap done: 1 host up, ${skillGroups.length} open ports.`, 'dim');
                break;
            case 'contact':
                if (profile.email) say(`email      ${profile.email}`);
                say(`github     ${profile.github}`, 'link');
                if (profile.linkedin) say(`linkedin   ${profile.linkedin}`, 'link');
                if (profile.facebook) say(`facebook   ${profile.facebook}`, 'link');
                if (profile.instagram) say(`instagram  ${profile.instagram}`, 'link');
                say('Run "open mail", "open workshops", or type github/linkedin/facebook/instagram.', 'dim');
                break;
            case 'resume':
            case 'github':
            case 'linkedin':
            case 'facebook':
            case 'instagram': {
                const url = {
                    resume: profile.resume,
                    github: profile.github,
                    linkedin: profile.linkedin,
                    facebook: profile.facebook,
                    instagram: profile.instagram,
                }[cmd.toLowerCase()];
                if (!url) { say(`${cmd}: not available yet.`, 'err'); break; }
                window.open(url, '_blank', 'noopener');
                say(`Opening ${cmd}...`, 'dim');
                break;
            }
            case 'open':
                if (apps.includes(arg.toLowerCase())) { openApp(arg.toLowerCase()); say(`Opening ${arg}...`, 'dim'); }
                else say(`open: unknown app "${arg}". Apps: ${apps.join(', ')}`, 'err');
                break;
            case 'date':
                say(new Date().toString());
                break;
            case 'echo':
                say(arg);
                break;
            case 'sudo':
                if (arg.toLowerCase() === 'hire prajjwal') {
                    say('Permission granted. Opening Mail so you can make it official...', 'hi');
                    openApp('mail');
                } else say('Nice try. (hint: sudo hire prajjwal)', 'err');
                break;
            case 'clear':
                setLines([]);
                return;
            default:
                say(`zsh: command not found: ${cmd}. Type "help".`, 'err');
        }

        setLines((l) => [...l, { text: TOP, tone: 'prompt' }, { text: `${BOTTOM} ${raw}`, tone: 'cmd' }, ...out]);
    };

    const onKeyDown = (e) => {
        if (e.key === 'Enter') {
            run(input);
            if (input.trim()) setHistory((h) => [input, ...h]);
            setInput('');
            setCursor(-1);
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            const next = Math.min(cursor + 1, history.length - 1);
            if (history[next] !== undefined) { setCursor(next); setInput(history[next]); }
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            const next = cursor - 1;
            setCursor(Math.max(next, -1));
            setInput(next >= 0 ? history[next] : '');
        } else if (e.key === 'Tab') {
            e.preventDefault();
            const match = commands.find((c) => c.startsWith(input.toLowerCase()));
            if (match && input) setInput(match + ' ');
        }
    };

    const toneClass = {
        prompt: 'text-[#5c9dff] font-bold',
        cmd: 'text-[#e6e9f2]',
        dim: 'text-[#8b93a7]',
        hi: 'text-[#5c9dff] font-semibold',
        err: 'text-[#ff5370]',
        link: 'text-[#4ade80] underline decoration-dotted',
    };

    return (
        <div
            onClick={() => inputRef.current?.focus()}
            className="os-scroll h-full bg-[#161b22] p-4 font-mono text-[13px] leading-relaxed text-[#e6edf3] cursor-text"
        >
            {lines.map((l, i) => (
                <pre key={i} className={`whitespace-pre-wrap break-words ${toneClass[l.tone] || ''}`}>{l.text}</pre>
            ))}
            <p className="font-bold text-[#5c9dff]">{TOP}</p>
            <div className="flex items-center gap-2" ref={bottomRef}>
                <span className="shrink-0 font-bold text-[#5c9dff]">{BOTTOM}</span>
                <input
                    ref={inputRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={onKeyDown}
                    autoFocus
                    spellCheck={false}
                    autoComplete="off"
                    aria-label="Terminal input"
                    className="flex-1 bg-transparent outline-none caret-[#4ade80]"
                />
            </div>
        </div>
    );
};

export default TerminalApp;
