import React from 'react';

// Flat, solid-colour launcher icon (no gradients, no shadow)
const AppIcon = ({ app, size = 56, className = '' }) => {
    const Icon = app.icon;
    return (
        <span className={`app-icon ${className}`} style={{ width: size, height: size, backgroundColor: app.color }}>
            <Icon size={typeof size === 'number' ? size * 0.55 : '55%'} weight="fill" />
        </span>
    );
};

export default AppIcon;
