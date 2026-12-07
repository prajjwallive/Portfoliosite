import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
    Play,
    Pause,
    ArrowCounterClockwise,
    Trophy,
    CaretUp,
    CaretDown,
    CaretLeft,
    CaretRight,
} from '@phosphor-icons/react';

const GRID = 20;
const CELL = 18;
const SIZE = GRID * CELL;

const DIRS = {
    UP: { x: 0, y: -1 },
    DOWN: { x: 0, y: 1 },
    LEFT: { x: -1, y: 0 },
    RIGHT: { x: 1, y: 0 },
};

const START_SNAKE = [
    { x: 10, y: 10 },
    { x: 9, y: 10 },
    { x: 8, y: 10 },
];

const readBest = () => {
    try { return Number(localStorage.getItem('kali-snake-best')) || 0; } catch { return 0; }
};

const writeBest = (n) => {
    try { localStorage.setItem('kali-snake-best', String(n)); } catch { /* storage unavailable */ }
};

const spawnFood = (snake) => {
    const occupied = new Set(snake.map((s) => `${s.x},${s.y}`));
    const free = [];
    for (let y = 0; y < GRID; y++) {
        for (let x = 0; x < GRID; x++) {
            if (!occupied.has(`${x},${y}`)) free.push({ x, y });
        }
    }
    return free.length ? free[Math.floor(Math.random() * free.length)] : null;
};

// Lightweight interactive Snake game ("Byte Snake") matching the dark-graphite OS theme
const SnakeApp = () => {
    const canvasRef = useRef(null);
    const touchRef = useRef(null);
    const stateRef = useRef({
        phase: 'ready', // 'ready' | 'playing' | 'paused' | 'over'
        snake: [...START_SNAKE],
        dir: DIRS.RIGHT,
        queue: [],
        food: { x: 15, y: 10 },
        score: 0,
    });

    const [phase, setPhase] = useState('ready');
    const [score, setScore] = useState(0);
    const [best, setBest] = useState(readBest);

    const draw = useCallback(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        const { snake, food } = stateRef.current;

        ctx.fillStyle = '#141720';
        ctx.fillRect(0, 0, SIZE, SIZE);

        // Subtle grid
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
        ctx.lineWidth = 1;
        for (let i = 1; i < GRID; i++) {
            const p = i * CELL + 0.5;
            ctx.beginPath(); ctx.moveTo(p, 0); ctx.lineTo(p, SIZE); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(0, p); ctx.lineTo(SIZE, p); ctx.stroke();
        }

        // Target data packet
        if (food) {
            const fx = food.x * CELL + CELL / 2;
            const fy = food.y * CELL + CELL / 2;
            ctx.fillStyle = 'rgba(34, 197, 94, 0.22)';
            ctx.beginPath();
            ctx.arc(fx, fy, 7.5, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#22c55e';
            ctx.beginPath();
            ctx.arc(fx, fy, 4.5, 0, Math.PI * 2);
            ctx.fill();
        }

        // Snake body + head
        snake.forEach((seg, i) => {
            const pad = i === 0 ? 1.5 : 2.5;
            const radius = i === 0 ? 5 : 4;
            const x = seg.x * CELL + pad;
            const y = seg.y * CELL + pad;
            const w = CELL - pad * 2;
            ctx.fillStyle = i === 0 ? '#60a5fa' : '#3b82f6';
            ctx.globalAlpha = i === 0 ? 1 : Math.max(0.42, 0.95 - i * 0.025);
            ctx.beginPath();
            ctx.roundRect(x, y, w, w, radius);
            ctx.fill();
        });
        ctx.globalAlpha = 1;
    }, []);

    const startGame = useCallback(() => {
        const s = stateRef.current;
        s.phase = 'playing';
        s.snake = [...START_SNAKE];
        s.dir = DIRS.RIGHT;
        s.queue = [];
        s.food = spawnFood(START_SNAKE);
        s.score = 0;
        setScore(0);
        setPhase('playing');
        draw();
    }, [draw]);

    const togglePause = useCallback(() => {
        const s = stateRef.current;
        if (s.phase === 'ready' || s.phase === 'over') {
            startGame();
            return;
        }
        s.phase = s.phase === 'playing' ? 'paused' : 'playing';
        setPhase(s.phase);
    }, [startGame]);

    const steer = useCallback((nextDir) => {
        const s = stateRef.current;
        if (s.phase === 'ready') startGame();
        if (s.phase !== 'playing') return;
        const last = s.queue.length ? s.queue[s.queue.length - 1] : s.dir;
        if (last.x + nextDir.x === 0 && last.y + nextDir.y === 0) return;
        if (last.x === nextDir.x && last.y === nextDir.y) return;
        if (s.queue.length < 2) s.queue.push(nextDir);
    }, [startGame]);

    // Scale canvas once for crisp retina rendering
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = SIZE * dpr;
        canvas.height = SIZE * dpr;
        canvas.getContext('2d').scale(dpr, dpr);
        draw();
    }, [draw]);

    // Keyboard controls
    useEffect(() => {
        const onKey = (e) => {
            if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
            const map = {
                ArrowUp: DIRS.UP, KeyW: DIRS.UP,
                ArrowDown: DIRS.DOWN, KeyS: DIRS.DOWN,
                ArrowLeft: DIRS.LEFT, KeyA: DIRS.LEFT,
                ArrowRight: DIRS.RIGHT, KeyD: DIRS.RIGHT,
            };
            if (map[e.code]) {
                e.preventDefault();
                steer(map[e.code]);
            } else if (e.code === 'Space') {
                e.preventDefault();
                togglePause();
            }
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [steer, togglePause]);

    // Game loop: single interval that redraws canvas directly without extra React re-renders
    useEffect(() => {
        if (phase !== 'playing') return undefined;
        const delay = Math.max(75, 130 - score * 2);
        const id = setInterval(() => {
            const s = stateRef.current;
            if (s.phase !== 'playing') return;
            if (s.queue.length) s.dir = s.queue.shift();

            const head = { x: s.snake[0].x + s.dir.x, y: s.snake[0].y + s.dir.y };
            const ate = s.food && head.x === s.food.x && head.y === s.food.y;
            const bodyToCheck = ate ? s.snake : s.snake.slice(0, -1);
            const crashed =
                head.x < 0 || head.x >= GRID ||
                head.y < 0 || head.y >= GRID ||
                bodyToCheck.some((seg) => seg.x === head.x && seg.y === head.y);

            if (crashed) {
                s.phase = 'over';
                setPhase('over');
                setBest((prev) => {
                    const next = Math.max(prev, s.score);
                    if (next > prev) writeBest(next);
                    return next;
                });
                draw();
                return;
            }

            s.snake = ate ? [head, ...s.snake] : [head, ...s.snake.slice(0, -1)];
            if (ate) {
                s.score += 1;
                s.food = spawnFood(s.snake);
                if (!s.food) {
                    s.phase = 'over';
                    setPhase('over');
                }
                setScore(s.score);
            }
            draw();
        }, delay);
        return () => clearInterval(id);
    }, [phase, score, draw]);

    const onTouchStart = (e) => {
        const t = e.touches[0];
        touchRef.current = { x: t.clientX, y: t.clientY };
    };

    const onTouchEnd = (e) => {
        if (!touchRef.current) return;
        const t = e.changedTouches[0];
        const dx = t.clientX - touchRef.current.x;
        const dy = t.clientY - touchRef.current.y;
        touchRef.current = null;
        if (Math.max(Math.abs(dx), Math.abs(dy)) < 18) return;
        if (Math.abs(dx) > Math.abs(dy)) steer(dx > 0 ? DIRS.RIGHT : DIRS.LEFT);
        else steer(dy > 0 ? DIRS.DOWN : DIRS.UP);
    };

    return (
        <div className="flex h-full flex-col bg-mantle p-4 text-ink select-none">
            <div className="mb-3 flex items-center justify-between text-xs font-mono">
                <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#22c55e]" />
                    <span className="font-semibold text-ink">Byte Snake</span>
                </div>
                <div className="flex items-center gap-4 tabular-nums">
                    <span className="text-muted">
                        Score <strong className="ml-1 text-base text-signal">{score}</strong>
                    </span>
                    <span className="inline-flex items-center gap-1 text-muted">
                        <Trophy size={13} weight="fill" className="text-[#f59e0b]" />
                        Best <strong className="ml-0.5 text-base text-ink">{best}</strong>
                    </span>
                    {phase === 'playing' || phase === 'paused' ? (
                        <button
                            type="button"
                            onClick={togglePause}
                            aria-label={phase === 'playing' ? 'Pause game' : 'Resume game'}
                            className="rounded-md bg-surface p-1 text-ink hover:bg-[#353740]"
                        >
                            {phase === 'playing' ? <Pause size={13} weight="fill" /> : <Play size={13} weight="fill" />}
                        </button>
                    ) : null}
                </div>
            </div>

            <div
                onTouchStart={onTouchStart}
                onTouchEnd={onTouchEnd}
                className="relative mx-auto flex aspect-square w-full max-w-[360px] flex-1 items-center justify-center overflow-hidden rounded-xl border border-hairline bg-[#141720]"
            >
                <canvas
                    ref={canvasRef}
                    style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                    aria-label="Byte Snake game board"
                />

                {phase === 'ready' && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#111215]/55 backdrop-blur-[2px]">
                        <h2 className="text-2xl font-bold tracking-tight text-ink">Byte Snake</h2>
                        <p className="mt-1 text-xs text-muted">Use Arrow keys, WASD, or swipe to capture packets</p>
                        <button type="button" onClick={startGame} className="os-btn-primary mt-4 text-xs">
                            <Play size={14} weight="fill" /> Start Game
                        </button>
                    </div>
                )}

                {phase === 'paused' && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#111215]/65 backdrop-blur-sm">
                        <h2 className="text-xl font-bold text-ink">Paused</h2>
                        <button type="button" onClick={togglePause} className="os-btn-primary mt-3 text-xs">
                            <Play size={14} weight="fill" /> Resume
                        </button>
                    </div>
                )}

                {phase === 'over' && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#111215]/75 backdrop-blur-sm">
                        <p className="text-xs font-semibold text-[#fb7185]">Stream Interrupted</p>
                        <h2 className="mt-1 text-2xl font-bold tracking-tight text-ink">Game Over</h2>
                        <p className="mt-1.5 font-mono text-sm text-muted">
                            Score <span className="font-bold text-signal">{score}</span> · Best <span className="font-bold text-ink">{best}</span>
                        </p>
                        <button type="button" onClick={startGame} className="os-btn-primary mt-4 text-xs">
                            <ArrowCounterClockwise size={14} weight="bold" /> Play Again
                        </button>
                    </div>
                )}
            </div>

            {/* Compact touch / mouse controls */}
            <div className="mt-3 flex items-center justify-center gap-1.5">
                <button type="button" onClick={() => steer(DIRS.LEFT)} aria-label="Move left" className="grid h-8 w-10 place-items-center rounded-md border border-hairline bg-surface text-ink hover:bg-[#353740]">
                    <CaretLeft size={16} weight="bold" />
                </button>
                <button type="button" onClick={() => steer(DIRS.UP)} aria-label="Move up" className="grid h-8 w-10 place-items-center rounded-md border border-hairline bg-surface text-ink hover:bg-[#353740]">
                    <CaretUp size={16} weight="bold" />
                </button>
                <button type="button" onClick={() => steer(DIRS.DOWN)} aria-label="Move down" className="grid h-8 w-10 place-items-center rounded-md border border-hairline bg-surface text-ink hover:bg-[#353740]">
                    <CaretDown size={16} weight="bold" />
                </button>
                <button type="button" onClick={() => steer(DIRS.RIGHT)} aria-label="Move right" className="grid h-8 w-10 place-items-center rounded-md border border-hairline bg-surface text-ink hover:bg-[#353740]">
                    <CaretRight size={16} weight="bold" />
                </button>
            </div>
        </div>
    );
};

export default SnakeApp;
