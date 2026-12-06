import React from 'react';
import KaliLogo from './KaliLogo';

// Tactical Kali Linux wallpaper: cobalt prism shards, PCB/network traces, LoRa RF rings, and centered Kali dragon crest
const Wallpaper = () => (
    <div className="pointer-events-none absolute inset-0 overflow-hidden bg-crust" aria-hidden="true">
        <svg
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 1600 900"
            preserveAspectRatio="xMidYMid slice"
        >
            <defs>
                <radialGradient id="kali-glow" cx="53%" cy="43%" r="52%">
                    <stop offset="0%" stopColor="#1d4ed8" stopOpacity="0.28" />
                    <stop offset="48%" stopColor="#0f2557" stopOpacity="0.16" />
                    <stop offset="100%" stopColor="#060911" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="signal-glow" cx="18%" cy="84%" r="38%">
                    <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.12" />
                    <stop offset="100%" stopColor="#060911" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="blade-a" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#132550" stopOpacity="0.82" />
                    <stop offset="100%" stopColor="#081022" stopOpacity="0.95" />
                </linearGradient>
                <linearGradient id="blade-b" x1="1" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2563eb" stopOpacity="0.24" />
                    <stop offset="100%" stopColor="#091328" stopOpacity="0.9" />
                </linearGradient>
                <pattern id="cyber-grid" width="48" height="48" patternUnits="userSpaceOnUse">
                    <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#367bf0" strokeOpacity="0.055" strokeWidth="1" />
                    <circle cx="0" cy="0" r="1.1" fill="#5596ff" fillOpacity="0.14" />
                </pattern>
            </defs>

            <rect width="1600" height="900" fill="#060911" />
            <rect width="1600" height="900" fill="url(#cyber-grid)" />
            <rect width="1600" height="900" fill="url(#kali-glow)" />
            <rect width="1600" height="900" fill="url(#signal-glow)" />

            {/* Angular Kali geometric prism facets */}
            <path d="M1600 0 L1020 0 L1600 580Z" fill="url(#blade-a)" />
            <path d="M1600 150 L1220 900 L1600 900Z" fill="#0c1938" fillOpacity="0.86" />
            <path d="M1600 440 L1410 900 L1600 900Z" fill="url(#blade-b)" />
            <path d="M1020 0 L1600 580" stroke="#367bf0" strokeOpacity="0.24" strokeWidth="1.2" />
            <path d="M1220 900 L1600 150" stroke="#22d3ee" strokeOpacity="0.14" strokeWidth="1" />

            <path d="M0 900 L0 480 L620 900Z" fill="#091226" fillOpacity="0.92" />
            <path d="M0 900 L760 900 L220 630Z" fill="#0d1c40" fillOpacity="0.7" />
            <path d="M0 900 L400 900 L130 770Z" fill="#152e68" fillOpacity="0.52" />
            <path d="M0 480 L620 900" stroke="#367bf0" strokeOpacity="0.2" strokeWidth="1.1" />

            {/* Centered LoRa / RF signal telemetry rings */}
            <g fill="none" stroke="#367bf0">
                <circle cx="848" cy="388" r="310" strokeOpacity="0.12" strokeWidth="1.2" strokeDasharray="6 10" />
                <circle cx="848" cy="388" r="226" strokeOpacity="0.18" strokeWidth="1.4" />
                <circle cx="848" cy="388" r="154" strokeOpacity="0.22" strokeWidth="1.2" strokeDasharray="2 6" />
                <circle cx="848" cy="388" r="106" fill="#0b1733" fillOpacity="0.52" strokeOpacity="0.32" strokeWidth="1.4" />
            </g>

            {/* Embedded PCB & network routing traces */}
            <g fill="none" stroke="#22d3ee" strokeOpacity="0.18" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M 140 155 H 300 L 350 205 H 495" />
                <path d="M 175 195 H 285 L 335 245 H 440" />
                <path d="M 620 770 H 770 L 820 720 H 950" />
            </g>
            <g fill="#22d3ee" fillOpacity="0.48">
                <circle cx="140" cy="155" r="2.8" />
                <circle cx="495" cy="205" r="2.8" />
                <circle cx="440" cy="245" r="2.2" />
                <circle cx="620" cy="770" r="2.8" />
                <circle cx="950" cy="720" r="2.8" />
            </g>
        </svg>

        {/* Kali Linux dragon emblem centered inside the RF ring */}
        <div className="absolute left-[53%] top-[43%] hidden -translate-x-1/2 -translate-y-1/2 items-center justify-center lg:flex">
            <KaliLogo size={156} className="text-[#4d8cf5]/30 drop-shadow-[0_0_28px_rgba(54,123,240,0.28)]" />
        </div>
    </div>
);

export default Wallpaper;
