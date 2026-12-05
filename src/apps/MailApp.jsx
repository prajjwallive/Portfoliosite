import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PaperPlaneTilt, Copy, Check } from '@phosphor-icons/react';
import { profile } from '../data';

// Contact window: Formspree if VITE_FORMSPREE_ENDPOINT is set, otherwise mailto
const MailApp = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [botField, setBotField] = useState('');
    const [status, setStatus] = useState(null);
    const [loading, setLoading] = useState(false);
    const [copied, setCopied] = useState(false);

    // Use Vite env var for Formspree endpoint (set VITE_FORMSPREE_ENDPOINT)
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

            if (FORMSPREE_ENDPOINT) {
                // Send to Formspree
                res = await fetch(FORMSPREE_ENDPOINT, {
                    method: 'POST',
                    headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
                    body: JSON.stringify({ name, email, message, _subject: `Portfolio message from ${name}`, botField }),
                });
            } else if (profile.email) {
                // No form service configured: hand the message to the visitor's mail app
                const href = `mailto:${profile.email}?subject=${encodeURIComponent(`Portfolio message from ${name}`)}&body=${encodeURIComponent(`${message}\n\n${name} (${email})`)}`;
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
                setStatus('error');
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
        <form onSubmit={handleSubmit} noValidate className="flex h-full flex-col">
            <div className="flex items-center justify-between gap-3 border-b border-hairline px-4 py-2.5">
                <p className="text-sm font-semibold">New Message</p>
                <button type="submit" disabled={loading} className="os-btn-primary !py-1.5 disabled:opacity-60">
                    <PaperPlaneTilt size={16} weight="fill" />
                    {loading ? 'Sending...' : 'Send'}
                </button>
            </div>

            <div className="px-4 text-[15px]">
                <div className="flex items-center gap-2 border-b border-hairline py-2.5">
                    <span className="w-16 text-muted">To:</span>
                    <span className="rounded-full bg-accent/10 px-2.5 py-0.5 text-accent font-medium">{profile.name}</span>
                    {profile.email && (
                        <button type="button" onClick={copyEmail} className="ml-auto inline-flex items-center gap-1 text-xs text-muted hover:text-ink" aria-live="polite">
                            {copied ? <><Check size={14} weight="bold" /> Copied</> : <><Copy size={14} weight="bold" /> {profile.email}</>}
                        </button>
                    )}
                </div>
                <label className="flex items-center gap-2 border-b border-hairline">
                    <span className="w-16 text-muted">Name:</span>
                    <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} required className="os-field" placeholder="Your name" />
                </label>
                <label className="flex items-center gap-2 border-b border-hairline">
                    <span className="w-16 text-muted">From:</span>
                    <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="os-field" placeholder="you@company.com" />
                </label>
            </div>

            <label htmlFor="message" className="sr-only">Message</label>
            <textarea
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                className="os-field flex-1 min-h-[10rem] resize-none px-4 py-3 leading-relaxed"
                placeholder="Hi Prajjwal, I'd love to talk about..."
            ></textarea>

            {/* Honeypot field for bots (visually hidden) */}
            <div className="sr-only">
                <label htmlFor="botField">Leave this field empty</label>
                <input id="botField" name="botField" value={botField} onChange={(e) => setBotField(e.target.value)} />
            </div>

            <div aria-live="polite" className="min-h-[2.75rem] border-t border-hairline px-4 py-2.5 text-sm">
                <AnimatePresence mode="wait">
                    {status === 'success' && (
                        <motion.p key="ok" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="font-medium text-[#32D74B]">
                            Message sent. I'll get back to you soon.
                        </motion.p>
                    )}
                    {status === 'error' && (
                        <motion.p key="err" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="font-medium text-[#FF6961]">
                            Couldn't send. Fill in every field, or email me directly.
                        </motion.p>
                    )}
                    {!status && <p className="text-muted">Usually replies within a day.</p>}
                </AnimatePresence>
            </div>
        </form>
    );
};

export default MailApp;
