import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    PaperPlaneTilt,
    Copy,
    Check,
    LinkedinLogo,
    FacebookLogo,
    InstagramLogo,
    GithubLogo,
} from '@phosphor-icons/react';
import { profile } from '../data';

const TOPICS = [
    { id: 'Workshop', hint: 'Tell me the workshop topic (Cybersecurity, Networking, ESP32/LoRa, or C), audience size, and preferred date...' },
    { id: 'Orientation / Intro Session', hint: 'Share your college or tech club details, target semester/cohort, and preferred schedule...' },
    { id: 'Class / Training', hint: 'Let me know the subject (Network & Cyber Security, C Programming, Embedded Systems), duration, and format...' },
    { id: 'General', hint: "Hi Prajjwal, I'd love to connect about..." },
];

// Native dark-graphite contact & workshop booking compose window
const MailApp = () => {
    const [topic, setTopic] = useState(TOPICS[0]);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [botField, setBotField] = useState('');
    const [status, setStatus] = useState(null);
    const [loading, setLoading] = useState(false);
    const [copied, setCopied] = useState(false);

    const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT || '';

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus(null);

        if (!name.trim() || !email.trim() || !message.trim()) {
            setStatus('error');
            return;
        }

        setLoading(true);

        try {
            let res;
            const subject = `[${topic.id}] Inquiry from ${name}`;

            if (FORMSPREE_ENDPOINT) {
                res = await fetch(FORMSPREE_ENDPOINT, {
                    method: 'POST',
                    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
                    body: JSON.stringify({ name, email, topic: topic.id, message, _subject: subject, botField }),
                });
            } else if (profile.email) {
                const href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Topic: ${topic.id}\n\n${message}\n\n${name} (${email})`)}`;
                window.location.href = href;
                res = { ok: true };
            } else {
                res = { ok: false, json: async () => ({}) };
            }

            if (res && res.ok) {
                setStatus('success');
                setName(''); setEmail(''); setMessage(''); setBotField('');
            } else {
                const data = res ? await res.json().catch(() => ({})) : {};
                console.error('Form error', data);
                setStatus('no-backend');
            }
        } catch (err) {
            console.error(err);
            setStatus('error');
        } finally {
            setLoading(false);
        }
    };

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(profile.email);
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
        } catch {
            window.location.href = `mailto:${profile.email}`;
        }
    };

    return (
        <form onSubmit={handleSubmit} noValidate className="flex h-full flex-col bg-base text-ink">
            <div className="flex items-center justify-between gap-3 border-b border-hairline px-4 py-2.5">
                <p className="text-sm font-semibold text-ink">Hire or Message Prajjwal</p>
                <button type="submit" disabled={loading} className="os-btn-primary !py-1.5 disabled:opacity-60">
                    <PaperPlaneTilt size={16} weight="fill" />
                    {loading ? 'Sending...' : 'Send'}
                </button>
            </div>

            <div className="px-4 text-[15px]">
                <div className="flex flex-wrap items-center gap-1.5 border-b border-hairline py-2.5">
                    <span className="mr-1 text-xs font-semibold text-muted">Inquiry:</span>
                    {TOPICS.map((t) => (
                        <button
                            key={t.id}
                            type="button"
                            onClick={() => setTopic(t)}
                            className={`rounded-md px-2.5 py-1 text-xs font-semibold transition ${topic.id === t.id ? 'bg-accent text-white' : 'bg-surface text-muted hover:bg-[#353740] hover:text-ink'}`}
                        >
                            {t.id}
                        </button>
                    ))}
                </div>
                <div className="flex items-center gap-2 border-b border-hairline py-2">
                    <span className="w-16 text-sm text-muted">To:</span>
                    <span className="rounded-full bg-accent/15 px-2.5 py-0.5 text-sm font-medium text-signal">{profile.name}</span>
                    {profile.email && (
                        <button type="button" onClick={copyEmail} className="ml-auto inline-flex items-center gap-1 text-xs text-muted hover:text-ink" aria-live="polite">
                            {copied ? <><Check size={14} weight="bold" /> Copied</> : <><Copy size={14} weight="bold" /> {profile.email}</>}
                        </button>
                    )}
                </div>
                <label className="flex items-center gap-2 border-b border-hairline">
                    <span className="w-16 text-sm text-muted">Name:</span>
                    <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} required className="os-field" placeholder="Your name or organization" />
                </label>
                <label className="flex items-center gap-2 border-b border-hairline">
                    <span className="w-16 text-sm text-muted">From:</span>
                    <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="os-field" placeholder="you@college.edu or company.com" />
                </label>
            </div>

            <label htmlFor="message" className="sr-only">Message</label>
            <textarea
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                className="os-field flex-1 min-h-[8.5rem] resize-none px-4 py-3 leading-relaxed"
                placeholder={topic.hint}
            ></textarea>

            {/* Honeypot field for bots (visually hidden) */}
            <div className="sr-only">
                <label htmlFor="botField">Leave this field empty</label>
                <input id="botField" name="botField" value={botField} onChange={(e) => setBotField(e.target.value)} />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-hairline bg-mantle px-4 py-2 text-xs">
                <span className="text-muted">Connect directly:</span>
                <div className="flex flex-wrap items-center gap-1.5">
                    <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-md border border-hairline bg-surface px-2 py-1 font-medium text-ink hover:bg-[#353740]">
                        <LinkedinLogo size={14} weight="fill" className="text-[#60a5fa]" /> LinkedIn
                    </a>
                    <a href={profile.facebook} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-md border border-hairline bg-surface px-2 py-1 font-medium text-ink hover:bg-[#353740]">
                        <FacebookLogo size={14} weight="fill" className="text-[#60a5fa]" /> Facebook
                    </a>
                    <a href={profile.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-md border border-hairline bg-surface px-2 py-1 font-medium text-ink hover:bg-[#353740]">
                        <InstagramLogo size={14} weight="fill" className="text-[#f472b6]" /> Instagram
                    </a>
                    <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-md border border-hairline bg-surface px-2 py-1 font-medium text-ink hover:bg-[#353740]">
                        <GithubLogo size={14} weight="fill" /> GitHub
                    </a>
                </div>
            </div>

            <div aria-live="polite" className="min-h-[2.5rem] border-t border-hairline bg-base px-4 py-2 text-sm">
                <AnimatePresence mode="wait">
                    {status === 'success' && (
                        <motion.p key="ok" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="font-medium text-[#4ade80]">
                            Message sent. I'll get back to you soon.
                        </motion.p>
                    )}
                    {status === 'no-backend' && (
                        <motion.p key="nobackend" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="font-medium text-signal">
                            Direct form delivery is not configured yet — message me directly on LinkedIn, Facebook, or Instagram above.
                        </motion.p>
                    )}
                    {status === 'error' && (
                        <motion.p key="err" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="font-medium text-[#fb7185]">
                            Fill in your name, email, and message, or connect directly on LinkedIn / Facebook / Instagram above.
                        </motion.p>
                    )}
                    {!status && <p className="text-xs text-muted">Available for workshops, orientation sessions, and classes.</p>}
                </AnimatePresence>
            </div>
        </form>
    );
};

export default MailApp;
