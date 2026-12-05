import React from 'react';

// Dark blue-black field with angular blue blades and a faint ring. Original artwork, flat shapes only.
const Wallpaper = () => (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <rect width="1600" height="900" fill="#0a0c12" />
        <circle cx="1130" cy="430" r="330" fill="none" stroke="#1b2c57" strokeWidth="2" />
        <circle cx="1130" cy="430" r="230" fill="none" stroke="#16244a" strokeWidth="2" />
        <circle cx="1130" cy="430" r="120" fill="#101b38" />
        <path d="M1600 0 L1010 0 L1600 720Z" fill="#0f1832" />
        <path d="M1600 180 L1230 900 L1600 900Z" fill="#13224a" />
        <path d="M1600 420 L1420 900 L1600 900Z" fill="#1a3170" />
        <path d="M0 900 L0 500 L600 900Z" fill="#0e172e" />
        <path d="M0 900 L760 900 L240 650Z" fill="#11204a" />
        <path d="M0 900 L380 900 L120 780Z" fill="#183070" />
    </svg>
);

export default Wallpaper;
