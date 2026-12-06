import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Play, ArrowCounterClockwise, Trophy } from '@phosphor-icons/react';

const W = 480;
const H = 360;
const BIRD_X = 112;
const BIRD_R = 13;
const GRAVITY = 1280;
const FLAP_V = -370;
const PIPE_W = 52;
const PIPE_GAP = 114;
const PIPE_SPEED = 165;
const SPAWN_DIST = 215;

const readBest = () => {
    try { return Number(localStorage.getItem('kali-flappy-best')) || 0; } catch { return 0; }
};

const writeBest = (n) => {
    try { localStorage.setItem('kali-flappy-best', String(n)); } catch { /* storage unavailable */ }
};

// Kali-themed Flappy Bird ("Flappy Packet"): fly a data packet through firewall gates
const FlappyApp = () => {
    const canvasRef = useRef(null);
    const stateRef = useRef({
        phase: 'ready', // 'ready' | 'playing' | 'over'
        y: H / 2,
        vy: 0,
        pipes: [],
        particles: [],
        score: 0,
        scroll: 0,
        flapAnim: 0,
    });

    const [phase, setPhase] = useState('ready');
    const [score, setScore] = useState(0);
    const [best, setBest] = useState(readBest);

    const resetAndFlap = useCallback(() => {
        const s = stateRef.current;
        if (s.phase === 'over' || s.phase === 'ready') {
            s.phase = 'playing';
            s.y = H / 2;
            s.vy = FLAP_V;
            s.pipes = [{ x: W + 90, gapY: 115 + Math.random() * (H - 230), passed: false }];
            s.particles = [];
            s.score = 0;
            s.flapAnim = 1;
            setScore(0);
            setPhase('playing');
            return;
        }
        s.vy = FLAP_V;
        s.flapAnim = 1;
        for (let i = 0; i < 4; i++) {
            s.particles.push({
                x: BIRD_X - 10,
                y: s.y + (Math.random() - 0.5) * 10,
                vx: -50 - Math.random() * 60,
                vy: (Math.random() - 0.5) * 70,
                life: 1,
            });
        }
    }, []);

    useEffect(() => {
        const onKey = (e) => {
            if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
            if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
                e.preventDefault();
                resetAndFlap();
            }
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [resetAndFlap]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = W * dpr;
        canvas.height = H * dpr;
        ctx.scale(dpr, dpr);

        let raf = 0;
        let last = performance.now();

        const crash = () => {
            const s = stateRef.current;
            if (s.phase === 'over') return;
            s.phase = 'over';
            setPhase('over');
            setBest((prev) => {
                const next = Math.max(prev, s.score);
                if (next > prev) writeBest(next);
                return next;
            });
        };

        const tick = (now) => {
            const dt = Math.min((now - last) / 1000, 0.05);
            last = now;
            const s = stateRef.current;

            if (s.phase === 'ready') {
                s.scroll = (s.scroll + 45 * dt) % 48;
                s.y = H / 2 + Math.sin(now / 260) * 9;
            } else if (s.phase === 'playing') {
                s.scroll = (s.scroll + PIPE_SPEED * dt) % 48;
                s.vy += GRAVITY * dt;
                s.y += s.vy * dt;
                s.flapAnim = Math.max(0, s.flapAnim - dt * 5);

                // Spawn and advance firewall gates
                const tail = s.pipes[s.pipes.length - 1];
                if (!tail || W - tail.x >= SPAWN_DIST) {
                    const margin = 64 + PIPE_GAP / 2;
                    s.pipes.push({
                        x: W + 24,
                        gapY: margin + Math.random() * (H - margin * 2),
                        passed: false,
                    });
                }

                for (const p of s.pipes) {
                    p.x -= PIPE_SPEED * dt;
                    if (!p.passed && p.x + PIPE_W < BIRD_X) {
                        p.passed = true;
                        s.score += 1;
                        setScore(s.score);
                    }
                    // Circle-vs-rect collision with slightly forgiving 2px padding
                    const hitX = BIRD_X + BIRD_R - 2 > p.x && BIRD_X - BIRD_R + 2 < p.x + PIPE_W;
                    if (hitX) {
                        const topEdge = p.gapY - PIPE_GAP / 2;
                        const botEdge = p.gapY + PIPE_GAP / 2;
                        if (s.y - BIRD_R + 2 < topEdge || s.y + BIRD_R - 2 > botEdge) {
                            crash();
                        }
                    }
                }
                s.pipes = s.pipes.filter((p) => p.x + PIPE_W > -12);

                if (s.y - BIRD_R < 0 || s.y + BIRD_R > H - 14) {
                    s.y = Math.max(BIRD_R, Math.min(H - 14 - BIRD_R, s.y));
                    crash();
                }
            }

            // Update telemetry trail particles
            for (const pt of s.particles) {
                pt.x += pt.vx * dt;
                pt.y += pt.vy * dt;
                pt.life -= dt * 2.6;
            }
            s.particles = s.particles.filter((pt) => pt.life > 0);

            // Render Kali obsidian background + scrolling network grid
            ctx.fillStyle = '#060911';
            ctx.fillRect(0, 0, W, H);

            ctx.strokeStyle = 'rgba(54, 123, 240, 0.10)';
            ctx.lineWidth = 1;
            for (let gx = -s.scroll; gx < W; gx += 48) {
                ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, H); ctx.stroke();
            }
            for (let gy = 0; gy < H; gy += 48) {
                ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke();
            }

            // Render Firewall Gates
            for (const p of s.pipes) {
                const topH = p.gapY - PIPE_GAP / 2;
                const botY = p.gapY + PIPE_GAP / 2;
                const botH = H - 14 - botY;

                const grad = ctx.createLinearGradient(p.x, 0, p.x + PIPE_W, 0);
                grad.addColorStop(0, '#12244d');
                grad.addColorStop(0.5, '#1d3b7a');
                grad.addColorStop(1, '#0f1e40');

                ctx.fillStyle = grad;
                ctx.fillRect(p.x, 0, PIPE_W, topH);
                ctx.fillRect(p.x, botY, PIPE_W, Math.max(0, botH));

                // Glowing cyan firewall caps
                ctx.fillStyle = '#22d3ee';
                ctx.fillRect(p.x - 3, topH - 8, PIPE_W + 6, 8);
                ctx.fillRect(p.x - 3, botY, PIPE_W + 6, 8);

                ctx.strokeStyle = 'rgba(85, 150, 255, 0.45)';
                ctx.strokeRect(p.x + 0.5, 0.5, PIPE_W - 1, topH - 8);
                ctx.strokeRect(p.x + 0.5, botY + 8, PIPE_W - 1, Math.max(0, botH - 8));
            }

            // Floor rail
            ctx.fillStyle = '#0e1629';
            ctx.fillRect(0, H - 14, W, 14);
            ctx.fillStyle = '#367bf0';
            ctx.fillRect(0, H - 14, W, 2);

            // Particles
            for (const pt of s.particles) {
                ctx.fillStyle = `rgba(34, 211, 238, ${Math.max(0, pt.life * 0.8)})`;
                ctx.beginPath();
                ctx.arc(pt.x, pt.y, 2.5 * pt.life, 0, Math.PI * 2);
                ctx.fill();
            }

            // Packet Bird
            const angle = s.phase === 'ready' ? 0 : Math.max(-0.45, Math.min(0.9, s.vy / 520));
            ctx.save();
            ctx.translate(BIRD_X, s.y);
            ctx.rotate(angle);

            // Outer glow
            ctx.fillStyle = 'rgba(54, 123, 240, 0.25)';
            ctx.beginPath();
            ctx.arc(0, 0, BIRD_R + 5, 0, Math.PI * 2);
            ctx.fill();

            // Body
            ctx.fillStyle = '#367bf0';
            ctx.beginPath();
            ctx.arc(0, 0, BIRD_R, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#22d3ee';
            ctx.lineWidth = 2;
            ctx.stroke();

            // Wing
            ctx.fillStyle = '#ebf0fa';
            ctx.beginPath();
            ctx.ellipse(-4, 2 - s.flapAnim * 5, 7, 4, -0.25, 0, Math.PI * 2);
            ctx.fill();

            // Visor eye + beak
            ctx.fillStyle = '#060911';
            ctx.beginPath();
            ctx.arc(5, -3, 3.2, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#34d399';
            ctx.beginPath();
            ctx.arc(6, -3.5, 1.3, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#f59e0b';
            ctx.beginPath();
            ctx.moveTo(BIRD_R - 1, -2);
            ctx.lineTo(BIRD_R + 7, 1);
            ctx.lineTo(BIRD_R - 1, 5);
            ctx.closePath();
            ctx.fill();

            ctx.restore();

            raf = requestAnimationFrame(tick);
        };

        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, []);

    return (
        <div className="flex h-full flex-col bg-crust p-4 select-none">
            <div className="mb-3 flex items-center justify-between text-xs font-mono">
                <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-signal" />
                    <span className="font-semibold text-ink">FLAPPY PACKET</span>
                    <span className="hidden text-muted sm:inline">· dodge firewall gates</span>
                </div>
                <div className="flex items-center gap-4 tabular-nums">
                    <span className="text-muted">
                        SCORE <strong className="ml-1 text-base text-[#34d399]">{score}</strong>
                    </span>
                    <span className="inline-flex items-center gap-1 text-muted">
                        <Trophy size={13} weight="fill" className="text-[#f59e0b]" />
                        BEST <strong className="ml-0.5 text-base text-ink">{best}</strong>
                    </span>
                </div>
            </div>

            <div
                onPointerDown={resetAndFlap}
                className="relative flex flex-1 cursor-pointer items-center justify-center overflow-hidden rounded-lg border border-hairline bg-crust"
            >
                <canvas
                    ref={canvasRef}
                    style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                    aria-label="Flappy Packet game canvas"
                />

                {phase === 'ready' && (
                    <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center bg-crust/40 backdrop-blur-[1px]">
                        <p className="font-mono text-xs text-signal">PACKET READY</p>
                        <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-ink">Flappy Packet</h2>
                        <p className="mt-1 text-xs text-muted">Click, tap, or press Space to fly through firewall gates</p>
                        <span className="os-btn-primary mt-4 text-xs">
                            <Play size={14} weight="fill" /> Start Flight
                        </span>
                    </div>
                )}

                {phase === 'over' && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-crust/75 backdrop-blur-sm">
                        <p className="font-mono text-xs text-[#ff5370]">CONNECTION BLOCKED</p>
                        <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-ink">Firewall Hit</h2>
                        <p className="mt-2 font-mono text-sm text-muted">
                            Score <span className="font-bold text-[#34d399]">{score}</span> · Best <span className="font-bold text-ink">{best}</span>
                        </p>
                        <button
                            type="button"
                            onPointerDown={(e) => { e.stopPropagation(); resetAndFlap(); }}
                            className="os-btn-primary mt-4 text-xs"
                        >
                            <ArrowCounterClockwise size={14} weight="bold" /> Play Again
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default FlappyApp;
