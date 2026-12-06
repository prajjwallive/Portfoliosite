import React from 'react';

// Stylized Kali-inspired dragon emblem, crisp at panel size (16px) and wallpaper watermark size
const KaliLogo = ({ size = 18, className = '' }) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
    >
        {/* Outer sweeping dragon silhouette: snout, horned crest, arched back, coiled tail */}
        <path
            d="M47 13c-3.5-4.4-10.2-6.8-17.2-5.4-5.4 1.1-10.3 4.4-13.6 9.3 3.4-1.8 7.5-2.1 11.1-0.8-5.1 2.2-9.5 6.8-10.8 12.7-1.4 6.1 0.5 12.6 5.2 16.9 4.5 4.2 11.4 6.2 18.4 4.8 4.9-1 9.5-3.6 13.4-7.6-5.2 2.4-11.2 2.9-16.4 1.1-4.8-1.6-8.4-5.2-9.4-9.8-0.9-4.2 0.7-8.6 4.1-11.1 2.9-2.1 6.7-2.6 10.2-1.2 1.8 0.7 3.3 1.9 4.2 3.5l5.4-1.8c-1.4-2.8-3.8-4.9-6.8-6.2l6.1-2.5-3.9-1.9z"
            fill="currentColor"
        />
        {/* Dragon head crest, fierce jaw, and wing fin */}
        <path
            d="M45.5 23.5l10.2-3.4-4.9 6.6 6.7 1.3-9.2 3.6c-1.1-2.4-2.1-5.2-2.8-8.1z"
            fill="currentColor"
        />
        {/* Tail barb */}
        <path
            d="M16.5 43.5c-4.6-2.4-7.9-7-8.4-12.5-0.4-4.5 1.2-9.1 4.2-12.5-5.6 4.3-8.6 11.5-7.4 18.6 1.2 7.3 6.8 13.4 14.3 15.8 6.4 2 13.8 1.4 20.1-1.9-8 1.5-16.6-0.8-22.8-7.5z"
            fill="currentColor"
            opacity="0.85"
        />
    </svg>
);

export default KaliLogo;
