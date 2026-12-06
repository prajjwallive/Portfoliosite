import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import KaliLogo from './KaliLogo';

const steps = [
    'Starting Kali Desktop Session',
    'Loading Network & Security Profile',
    'Mounting Portfolio Workspace',
    'Ready',
];

// Quiet native dark OS startup splash. Click anywhere to skip.
const Boot = ({ onDone }) => {
    const [step, setStep] = useState(0);

    useEffect(() => {
        if (step >= steps.length) {
            const id = setTimeout(onDone, 260);
            return () => clearTimeout(id);
        }
        const id = setTimeout(() => setStep((v) => v + 1), 220);
        return () => clearTimeout(id);
    }, [step, onDone]);

    const pct = Math.min(100, Math.round((step / steps.length) * 100));

    return (
        <motion.div
            onClick={onDone}
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.35 } }}
            className="fixed inset-0 z-[2000] grid cursor-pointer place-items-center bg-crust p-6 text-ink"
            role="status"
            aria-label="Starting desktop workspace"
        >
            <div className="flex w-full max-w-xs flex-col items-center text-center">
                <div className="grid h-16 w-16 place-items-center rounded-2xl border border-white/[0.10] bg-base text-accent shadow-window">
                    <KaliLogo size={36} />
                </div>
                <p className="mt-4 text-sm font-semibold tracking-tight text-ink">Prajjwal Adhikari</p>
                <p className="mt-0.5 text-xs text-muted">Assistant Lecturer · United Technical College</p>
                <div className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.08]">
                    <div
                        className="h-full rounded-full bg-accent transition-[width] duration-200"
                        style={{ width: `${pct}%` }}
                    />
                </div>
                <p className="mt-2.5 font-mono text-[11px] text-muted">
                    {steps[Math.min(step, steps.length - 1)]}
                </p>
            </div>
        </motion.div>
    );
};

export default Boot;
