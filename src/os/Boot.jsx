import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import KaliLogo from './KaliLogo';

const log = [
    'Reached target Basic System',
    'Mounted /home/prajjwal/cyber-embedded-lab',
    'Started Network Security & Packet Monitor (netsec)',
    'Started LoRa & ESP32 Telemetry Daemon (lora-gw)',
    'Loaded UTEC Teaching & Workshops Profile',
    'Reached target Graphical Interface',
];

// GRUB menu, then a systemd-style boot log. Click anywhere to skip.
const Boot = ({ onDone }) => {
    const [phase, setPhase] = useState('grub');
    const [n, setN] = useState(0);

    useEffect(() => {
        if (phase === 'grub') { const id = setTimeout(() => setPhase('log'), 1100); return () => clearTimeout(id); }
        if (n >= log.length) { const id = setTimeout(onDone, 450); return () => clearTimeout(id); }
        const id = setTimeout(() => setN((v) => v + 1), 230);
        return () => clearTimeout(id);
    }, [phase, n, onDone]);

    return (
        <motion.div
            onClick={onDone}
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.4 } }}
            className="fixed inset-0 z-[2000] cursor-pointer bg-crust p-6 font-mono text-[13px] leading-6 text-ink"
            role="status"
            aria-label="Starting Kali GNU/Linux"
        >
            {phase === 'grub' ? (
                <div className="mx-auto mt-10 max-w-xl">
                    <div className="mb-3 flex items-center justify-center gap-2 text-accent">
                        <KaliLogo size={24} />
                        <p className="text-muted">GNU GRUB  version 2.12</p>
                    </div>
                    <ul className="mt-4 bg-base p-3">
                        <li className="bg-accent px-2 text-crust">*Kali GNU/Linux</li>
                        <li className="px-2">Advanced options for Kali GNU/Linux</li>
                        <li className="px-2">Kali GNU/Linux, with Linux 6.8 (recovery mode)</li>
                    </ul>
                    <p className="mt-4 text-muted">The highlighted entry will be executed automatically in 1s.</p>
                </div>
            ) : (
                <>
                    <p className="text-muted">Kali GNU/Linux Rolling kali tty1</p>
                    {log.slice(0, n).map((msg) => (
                        <p key={msg}><span className="text-[#4ade80]">[  OK  ]</span> {msg}</p>
                    ))}
                </>
            )}
        </motion.div>
    );
};

export default Boot;
