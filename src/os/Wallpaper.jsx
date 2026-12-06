import React from 'react';

// Official Kali Linux 2026 wallpaper (kali-net-16x9.jpg from gitlab.com/kalilinux/packages/kali-wallpapers)
const Wallpaper = () => (
    <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[#0b0c10]" aria-hidden="true">
        <img
            src="/wallpaper.jpg"
            alt="Official Kali Linux dark network wallpaper"
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-center"
        />
    </div>
);

export default Wallpaper;
