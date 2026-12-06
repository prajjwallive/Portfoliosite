import React, { useState } from 'react';
import { motion, useDragControls, useMotionValue, useReducedMotion } from 'framer-motion';

const spring = { type: 'spring', stiffness: 380, damping: 32 };

// Adwaita-style round header-bar button with a 24px hit area
const HeaderButton = ({ label, glyph, onClick, danger }) => (
    <button
        type="button"
        onClick={(e) => { e.stopPropagation(); onClick(); }}
        aria-label={label}
        title={label}
        className={`grid h-6 w-6 place-items-center rounded-md bg-surface text-[13px] font-bold leading-none text-ink ${danger ? 'hover:bg-[#ff5370] hover:text-crust' : 'hover:bg-[#343950]'}`}
    >
        {glyph}
    </button>
);

// A draggable, focusable app window with traffic-light controls.
// Outer element handles drag + open/close; inner handles minimize.
const Window = ({ app, zIndex, focused, minimized, origin, constraintsRef, onFocus, onClose, onMinimize, openApp }) => {
    const controls = useDragControls();
    const reduce = useReducedMotion();
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const [maximized, setMaximized] = useState(false);
    const Content = app.component;

    const toggleMax = () => {
        x.set(0);
        y.set(0);
        setMaximized((m) => !m);
    };

    const frame = maximized
        ? { left: 72, top: 8, width: 'calc(100% - 80px)', height: 'calc(100% - 16px)' }
        : { left: origin.x, top: origin.y, width: app.size.w, height: app.size.h };

    return (
        <motion.div
            drag={!maximized}
            dragControls={controls}
            dragListener={false}
            dragMomentum={false}
            dragConstraints={constraintsRef}
            dragElastic={0.05}
            onPointerDown={onFocus}
            style={{ x, y, zIndex, ...frame, maxWidth: 'calc(100% - 80px)', maxHeight: 'calc(100% - 16px)' }}
            initial={reduce ? false : { opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.88, transition: { duration: 0.16 } }}
            transition={spring}
            className="absolute transition-[width,height,left,top] duration-300 ease-out"
            role="dialog"
            aria-label={app.title}
        >
            <motion.div
                animate={minimized ? { opacity: 0, scale: 0.2, x: -400 } : { opacity: 1, scale: 1, x: 0 }}
                transition={reduce ? { duration: 0 } : spring}
                style={{ pointerEvents: minimized ? 'none' : 'auto', transformOrigin: 'left center' }}
                className={`flex h-full flex-col overflow-hidden rounded-lg border border-hairline bg-base/95 shadow-window backdrop-blur-md ${focused ? '' : 'opacity-95'}`}
            >
                {/* Header bar: drag handle, title left, controls right */}
                <div
                    onPointerDown={(e) => { onFocus(); if (!maximized) controls.start(e); }}
                    onDoubleClick={toggleMax}
                    className={`flex h-10 shrink-0 cursor-grab items-center justify-between px-3 active:cursor-grabbing select-none touch-none ${focused ? 'bg-mantle' : 'bg-crust'}`}
                >
                    <p className={`truncate text-[13px] font-bold ${focused ? 'text-ink' : 'text-muted'}`}>{app.title}</p>
                    <div className="flex items-center gap-1.5" onPointerDown={(e) => e.stopPropagation()}>
                        <HeaderButton label="Minimize" glyph="−" onClick={onMinimize} />
                        <HeaderButton label="Maximize" glyph={maximized ? '❐' : '□'} onClick={toggleMax} />
                        <HeaderButton label="Close" glyph="×" onClick={onClose} danger />
                    </div>
                </div>

                <div className="min-h-0 flex-1">
                    <Content openApp={openApp} />
                </div>
            </motion.div>
        </motion.div>
    );
};

export default Window;
