import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const log = [
    ['ok', 'Reached target Basic System'],
    ['ok', 'Mounted /home/prajjwal/projects'],
    ['ok', 'Started LoRa Gateway Daemon (lora-gw)'],
    ['ok', 'Started Honours Cabinet'],
    ['ok', 'Started Display Manager (gd-wm, tiling off, vibes on)'],
    ['ok', 'Reached target Graphical Interface'],
];

// systemd-style boot log; click anywhere to skip
const Boot = ({ onDone }) => {
    const [n, setN] = useState(0);
    useEffect(() => {
        if (n >= log.length) { const id = setTimeout(onDone, 450); return () => clearTimeout(id); }
        const id = setTimeout(() => setN((v) => v + 1), 230);
        return () => clearTimeout(id);
    }, [n, onDone]);

    return (
        <motion.div
            onClick={onDone}
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.4 } }}
            className="fixed inset-0 z-[2000] cursor-pointer bg-crust p-6 font-mono text-[13px] leading-6 text-ink"
            role="status"
            aria-label="Starting PrajjwalOS Linux"
        >
            <p className="text-muted">PrajjwalOS Linux 6.8.0-pa (tty1)</p>
            {log.slice(0, n).map(([, msg]) => (
                <p key={msg}><span className="text-[#a6e3a1]">[  OK  ]</span> {msg}</p>
            ))}
        </motion.div>
    );
};

export default Boot;
