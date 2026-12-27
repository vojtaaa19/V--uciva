import { useCallback, useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, Volume2, VolumeX, X } from 'lucide-react';

interface RelaxRocketGameProps {
  bestStars: number;
  onUpdateBest: (stars: number) => void;
  onClose: () => void;
}

type GameMode = 'title' | 'playing' | 'paused';

interface StarObj {
  x: number;
  y: number;
  r: number;
  speed: number;
  alpha: number;
  twinklePhase: number;
}

interface Collectible {
  active: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  kind: 'star' | 'heart';
  size: number;
  phase: number;
}

interface Particle {
  active: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
}

// Gentle C major pentatonic notes for calming chimes
const PENTATONIC = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];

export function RelaxRocketGame({
  bestStars,
  onUpdateBest,
  onClose,
}: RelaxRocketGameProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [mode, setMode] = useState<GameMode>('title');
  const [stars, setStars] = useState(0);
  const [hearts, setHearts] = useState(0);
  const [muted, setMuted] = useState(false);
  const [breathText, setBreathText] = useState<'Nádech...' | 'Výdech...'>('Nádech...');

  const modeRef = useRef<GameMode>('title');
  const mutedRef = useRef(false);
  const bestRef = useRef(bestStars);
  const onUpdateBestRef = useRef(onUpdateBest);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const scoreRef = useRef({ stars: 0, hearts: 0 });
  const keysRef = useRef<Set<string>>(new Set());
  const pointerTargetRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    modeRef.current = mode;
    document.body.dataset.state = mode;
  }, [mode]);

  useEffect(() => {
    mutedRef.current = muted;
  }, [muted]);

  useEffect(() => {
    bestRef.current = bestStars;
  }, [bestStars]);

  useEffect(() => {
    onUpdateBestRef.current = onUpdateBest;
  }, [onUpdateBest]);

  useEffect(() => {
    return () => {
      delete document.body.dataset.state;
      audioCtxRef.current?.close().catch(() => {});
    };
  }, []);

  const playChime = useCallback((kind: 'star' | 'heart') => {
    if (mutedRef.current) return;
    try {
      if (!audioCtxRef.current) {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return;
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const base = PENTATONIC[Math.floor(Math.random() * PENTATONIC.length)];
      osc.type = 'sine';
      osc.frequency.setValueAtTime(kind === 'heart' ? base * 1.25 : base, ctx.currentTime);
      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(kind === 'heart' ? 0.08 : 0.06, ctx.currentTime + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.75);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.8);
    } catch {
      // Ignore audio errors in headless environments
    }
  }, []);

  const startFlight = useCallback(() => {
    keysRef.current.clear();
    pointerTargetRef.current = null;
    scoreRef.current = { stars: 0, hearts: 0 };
    setStars(0);
    setHearts(0);
    modeRef.current = 'playing';
    document.body.dataset.state = 'playing';
    setMode('playing');
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    canvasRef.current?.focus();
  }, []);

  // Keyboard bindings
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key.toLowerCase() === 'p') {
        e.preventDefault();
        if (modeRef.current === 'playing') setMode('paused');
        else if (modeRef.current === 'paused') setMode('playing');
        else if (e.key === 'Escape') onClose();
        return;
      }
      if (e.key.toLowerCase() === 'm') {
        setMuted((prev) => !prev);
        return;
      }
      if (modeRef.current === 'title' && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        startFlight();
        return;
      }
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }
      keysRef.current.add(e.key.toLowerCase());
    };

    const onKeyUp = (e: KeyboardEvent) => {
      keysRef.current.delete(e.key.toLowerCase());
    };

    const clearInputs = () => {
      keysRef.current.clear();
      pointerTargetRef.current = null;
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', clearInputs);
    document.addEventListener('visibilitychange', clearInputs);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', clearInputs);
      document.removeEventListener('visibilitychange', clearInputs);
    };
  }, [onClose, startFlight]);

  // Main 60fps Canvas loop (decoupled from React renders)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    // Pre-allocate parallax stars
    const bgStars: StarObj[] = Array.from({ length: 110 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.9 + Math.random() * 2.1,
      speed: 14 + Math.random() * 44,
      alpha: 0.35 + Math.random() * 0.65,
      twinklePhase: Math.random() * Math.PI * 2,
    }));

    // Pooled collectibles
    const collectibles: Collectible[] = Array.from({ length: 24 }, () => ({
      active: false,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      kind: 'star',
      size: 16,
      phase: 0,
    }));

    // Pooled particles (zero GC inside rAF)
    const particles: Particle[] = Array.from({ length: 140 }, () => ({
      active: false,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      life: 0,
      maxLife: 1,
      size: 3,
      color: '#ffd6e0',
    }));
    let particleCursor = 0;

    const spawnParticle = (
      x: number,
      y: number,
      vx: number,
      vy: number,
      life: number,
      size: number,
      color: string,
    ) => {
      const p = particles[particleCursor];
      particleCursor = (particleCursor + 1) % particles.length;
      p.active = true;
      p.x = x;
      p.y = y;
      p.vx = vx;
      p.vy = vy;
      p.life = life;
      p.maxLife = life;
      p.size = size;
      p.color = color;
    };

    const spawnCollectible = (forceX?: number) => {
      const slot = collectibles.find((c) => !c.active);
      if (!slot) return;
      slot.active = true;
      slot.x = forceX ?? width + 40;
      slot.y = 75 + Math.random() * Math.max(120, height - 180);
      slot.vx = -(78 + Math.random() * 48);
      slot.vy = 0;
      slot.kind = Math.random() < 0.28 ? 'heart' : 'star';
      slot.size = slot.kind === 'heart' ? 19 : 16;
      slot.phase = Math.random() * Math.PI * 2;
    };

    // Seed initial gentle collectibles
    for (let i = 0; i < 6; i += 1) {
      spawnCollectible(width * 0.45 + i * 165);
    }

    const rocket = {
      x: Math.max(110, width * 0.22),
      y: height * 0.5,
      vx: 0,
      vy: 0,
      angle: 0,
    };

    let lastTime = performance.now();
    let elapsed = 0;
    let spawnTimer = 0.8;
    let trailTimer = 0;
    let lastBreathLabel: 'Nádech...' | 'Výdech...' = 'Nádech...';
    let rafId = 0;

    const drawHeart = (x: number, y: number, s: number, fill: string) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.beginPath();
      ctx.moveTo(0, s * 0.35);
      ctx.bezierCurveTo(-s * 0.9, -s * 0.25, -s * 0.8, -s * 0.95, 0, -s * 0.35);
      ctx.bezierCurveTo(s * 0.8, -s * 0.95, s * 0.9, -s * 0.25, 0, s * 0.35);
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.restore();
    };

    const drawStarShape = (x: number, y: number, r: number, fill: string) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.beginPath();
      for (let i = 0; i < 5; i += 1) {
        const a = (i * 2 * Math.PI) / 5 - Math.PI / 2;
        const ia = a + Math.PI / 5;
        ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        ctx.lineTo(Math.cos(ia) * (r * 0.45), Math.sin(ia) * (r * 0.45));
      }
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.restore();
    };

    const drawRocket = (x: number, y: number, angle: number, t: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);

      // Soft warm exhaust flame
      const flameLen = 22 + Math.sin(t * 20) * 5;
      const flameGrad = ctx.createLinearGradient(-22, 0, -22 - flameLen, 0);
      flameGrad.addColorStop(0, '#fff5f7');
      flameGrad.addColorStop(0.45, '#fda4af');
      flameGrad.addColorStop(1, 'rgba(225, 29, 72, 0)');
      ctx.beginPath();
      ctx.moveTo(-20, -7);
      ctx.quadraticCurveTo(-22 - flameLen, 0, -20, 7);
      ctx.closePath();
      ctx.fillStyle = flameGrad;
      ctx.fill();

      // Rocket fins (rose-crimson)
      ctx.fillStyle = '#e11d48';
      ctx.beginPath();
      ctx.moveTo(-18, -9);
      ctx.lineTo(-27, -20);
      ctx.lineTo(-8, -11);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(-18, 9);
      ctx.lineTo(-27, 20);
      ctx.lineTo(-8, 11);
      ctx.closePath();
      ctx.fill();

      // White sleek body
      ctx.fillStyle = '#fffafc';
      ctx.strokeStyle = '#fec2d2';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(30, 0);
      ctx.quadraticCurveTo(15, -14, -20, -11);
      ctx.lineTo(-20, 11);
      ctx.quadraticCurveTo(15, 14, 30, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Rose nose cone
      ctx.fillStyle = '#be123c';
      ctx.beginPath();
      ctx.moveTo(30, 0);
      ctx.quadraticCurveTo(22, -7.5, 14, -9.8);
      ctx.lineTo(14, 9.8);
      ctx.quadraticCurveTo(22, 7.5, 30, 0);
      ctx.closePath();
      ctx.fill();

      // Cute porthole window
      ctx.fillStyle = '#ffe4ec';
      ctx.strokeStyle = '#be123c';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 6.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(-2, -2, 2, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    const tick = (now: number) => {
      const rawDt = (now - lastTime) / 1000;
      lastTime = now;
      const dt = Math.min(rawDt, 0.05);
      const curMode = modeRef.current;

      if (curMode !== 'paused') {
        elapsed += dt;
      }

      // Soft twilight rose sky gradient
      const bg = ctx.createLinearGradient(0, 0, 0, height);
      bg.addColorStop(0, '#2a1022');
      bg.addColorStop(0.55, '#431731');
      bg.addColorStop(1, '#220c1a');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      // Gentle radial warmth
      const glow = ctx.createRadialGradient(
        width * 0.72,
        height * 0.28,
        20,
        width * 0.72,
        height * 0.28,
        Math.max(width, height) * 0.55,
      );
      glow.addColorStop(0, 'rgba(251, 113, 133, 0.18)');
      glow.addColorStop(1, 'rgba(251, 113, 133, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // Breathing guide circle (gentle 8s cycle: 4s in, 4s out)
      const breathPhase = (Math.sin((elapsed * Math.PI * 2) / 8 - Math.PI / 2) + 1) / 2;
      const breathLabel: 'Nádech...' | 'Výdech...' =
        Math.cos((elapsed * Math.PI * 2) / 8 - Math.PI / 2) >= 0
          ? 'Nádech...'
          : 'Výdech...';
      if (breathLabel !== lastBreathLabel && curMode === 'playing') {
        lastBreathLabel = breathLabel;
        setBreathText(breathLabel);
      }

      if (curMode === 'playing') {
        const bx = width * 0.5;
        const by = height * 0.5;
        const br = 70 + breathPhase * 52;
        ctx.save();
        ctx.beginPath();
        ctx.arc(bx, by, br, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(254, 194, 210, ${0.12 + breathPhase * 0.14})`;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.restore();
      }

      // Update & draw background stars
      for (const s of bgStars) {
        if (curMode !== 'paused') {
          s.x -= s.speed * dt;
          if (s.x < -4) {
            s.x = width + 4;
            s.y = Math.random() * height;
          }
        }
        const tw = 0.6 + 0.4 * Math.sin(elapsed * 2.2 + s.twinklePhase);
        ctx.fillStyle = `rgba(255, 240, 244, ${s.alpha * tw})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Rocket movement
      if (curMode === 'title') {
        rocket.x = Math.max(width * 0.66, width - 340);
        rocket.y = height * 0.48 + Math.sin(elapsed * 1.4) * 26;
        rocket.angle = Math.cos(elapsed * 1.4) * 0.08;
      } else if (curMode === 'playing') {
        const speed = 340;
        let ax = 0;
        let ay = 0;
        if (keysRef.current.has('arrowup') || keysRef.current.has('w')) ay -= 1;
        if (keysRef.current.has('arrowdown') || keysRef.current.has('s')) ay += 1;
        if (keysRef.current.has('arrowleft') || keysRef.current.has('a')) ax -= 1;
        if (keysRef.current.has('arrowright') || keysRef.current.has('d')) ax += 1;

        if (ax !== 0 || ay !== 0) {
          pointerTargetRef.current = null;
          const len = Math.hypot(ax, ay);
          rocket.vx += ((ax / len) * speed - rocket.vx) * Math.min(1, dt * 8);
          rocket.vy += ((ay / len) * speed - rocket.vy) * Math.min(1, dt * 8);
        } else if (pointerTargetRef.current) {
          const dx = pointerTargetRef.current.x - rocket.x;
          const dy = pointerTargetRef.current.y - rocket.y;
          rocket.vx += (Math.max(-speed, Math.min(speed, dx * 4.5)) - rocket.vx) * Math.min(1, dt * 8);
          rocket.vy += (Math.max(-speed, Math.min(speed, dy * 4.5)) - rocket.vy) * Math.min(1, dt * 8);
        } else {
          rocket.vx *= Math.pow(0.08, dt);
          rocket.vy *= Math.pow(0.08, dt);
        }

        rocket.x = Math.max(54, Math.min(width - 54, rocket.x + rocket.vx * dt));
        rocket.y = Math.max(70, Math.min(height - 70, rocket.y + rocket.vy * dt));
        rocket.angle = (rocket.vy / speed) * 0.28;
      }

      // Rocket trail particles
      if (curMode !== 'paused') {
        trailTimer -= dt;
        if (trailTimer <= 0) {
          trailTimer = 0.045;
          spawnParticle(
            rocket.x - 24,
            rocket.y + (Math.random() - 0.5) * 6,
            -70 - Math.random() * 40,
            (Math.random() - 0.5) * 18,
            0.65,
            2.5 + Math.random() * 2.5,
            Math.random() < 0.5 ? '#fec2d2' : '#fda4af',
          );
        }
      }

      // Spawn & update collectibles
      if (curMode === 'playing') {
        spawnTimer -= dt;
        if (spawnTimer <= 0) {
          spawnTimer = 1.05 + Math.random() * 0.55;
          spawnCollectible();
        }
      }

      for (const c of collectibles) {
        if (!c.active) continue;
        if (curMode === 'playing') {
          c.x += c.vx * dt;
          c.y += Math.sin(elapsed * 2 + c.phase) * 24 * dt;
          if (c.x < -50) {
            c.active = false;
            continue;
          }
          // Generous cozy pickup radius
          const dist = Math.hypot(c.x - rocket.x, c.y - rocket.y);
          if (dist < c.size + 30) {
            c.active = false;
            playChime(c.kind);
            const burstColor = c.kind === 'heart' ? '#fb7185' : '#fde68a';
            for (let i = 0; i < 12; i += 1) {
              const ang = (Math.PI * 2 * i) / 12 + Math.random() * 0.3;
              const spd = 45 + Math.random() * 85;
              spawnParticle(
                c.x,
                c.y,
                Math.cos(ang) * spd,
                Math.sin(ang) * spd,
                0.75 + Math.random() * 0.35,
                2.5 + Math.random() * 2.5,
                burstColor,
              );
            }
            if (c.kind === 'heart') {
              scoreRef.current.hearts += 1;
              scoreRef.current.stars += 2;
              setHearts(scoreRef.current.hearts);
              setStars(scoreRef.current.stars);
            } else {
              scoreRef.current.stars += 1;
              setStars(scoreRef.current.stars);
            }
            if (scoreRef.current.stars > bestRef.current) {
              bestRef.current = scoreRef.current.stars;
              onUpdateBestRef.current(scoreRef.current.stars);
            }
            continue;
          }
        }
        const bobY = c.y + Math.sin(elapsed * 2.2 + c.phase) * 4;
        if (c.kind === 'heart') {
          drawHeart(c.x, bobY, c.size, '#fb7185');
        } else {
          drawStarShape(c.x, bobY, c.size, '#fde68a');
        }
      }

      // Particles
      for (const p of particles) {
        if (!p.active) continue;
        if (curMode !== 'paused') {
          p.life -= dt;
          if (p.life <= 0) {
            p.active = false;
            continue;
          }
          p.x += p.vx * dt;
          p.y += p.vy * dt;
        }
        ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (p.life / p.maxLife), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Draw Rocket
      drawRocket(rocket.x, rocket.y, rocket.angle, elapsed);

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [playChime]);

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (modeRef.current !== 'playing') return;
    if (e.buttons === 1 || e.pointerType === 'touch' || e.pointerType === 'mouse') {
      pointerTargetRef.current = { x: e.clientX, y: e.clientY };
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 select-none overflow-hidden bg-[#2a1022]"
      role="dialog"
      aria-modal="true"
      aria-label="Relaxační hra s raketkou — Hvězdný oddech"
    >
      <canvas
        ref={canvasRef}
        tabIndex={0}
        data-testid="rocket-game-canvas"
        onPointerMove={handlePointerMove}
        onPointerDown={handlePointerMove}
        onPointerLeave={() => {
          pointerTargetRef.current = null;
        }}
        className="block h-full w-full touch-none outline-none"
      />

      {/* Title Screen Overlay */}
      {mode === 'title' && (
        <div className="pointer-events-none fixed inset-0 flex flex-col justify-between p-6 sm:p-12">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={onClose}
              aria-label="Zavřít relaxační hru"
              className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-xl bg-white/12 text-white transition-colors hover:bg-white/22"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="max-w-md">
            <h2 className="font-[Outfit] text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Hvězdný oddech
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#ffe0e8]">
              Klidný let mezi hvězdami na chvilku vydechnutí od učení. Žádný
              stres ani prohra — jen sbírej hvězdičky a srdíčka podle rytmu
              pomalého dechu.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                data-start="true"
                onClick={startFlight}
                className="pointer-events-auto inline-flex items-center gap-2 rounded-xl bg-[#e11d48] px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-[#be123c]"
              >
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                <span>Vzlétnout</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="pointer-events-auto rounded-xl bg-white/12 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/22"
              >
                Zpět k učení
              </button>
            </div>
          </div>

          <p className="text-xs text-[#fec2d2]/85">
            Ovládání: Šipky / WASD nebo myš · P / Esc pauza · M zvuk
          </p>
        </div>
      )}

      {/* Active Playing HUD (minimal perimeter clusters, zero backdrop-blur) */}
      {mode === 'playing' && (
        <div className="pointer-events-none fixed inset-0 flex flex-col justify-between p-4 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            {/* Top-left Score Cluster */}
            <div className="flex items-baseline gap-6 rounded-2xl bg-[#1f0b18]/75 px-5 py-2.5 text-white">
              <div>
                <div className="text-[10px] font-semibold tracking-wider text-[#fec2d2]">
                  HVĚZDY
                </div>
                <div
                  data-testid="rocket-score"
                  className="tabular-nums font-[Outfit] text-2xl font-bold leading-none text-[#fde68a]"
                >
                  {stars}
                </div>
              </div>
              <div>
                <div className="text-[10px] font-semibold tracking-wider text-[#fec2d2]">
                  SRDÍČKA
                </div>
                <div className="tabular-nums font-[Outfit] text-2xl font-bold leading-none text-[#fb7185]">
                  {hearts}
                </div>
              </div>
              <div>
                <div className="text-[10px] font-semibold tracking-wider text-[#fec2d2]">
                  NEJLEPŠÍ
                </div>
                <div className="tabular-nums font-[Outfit] text-2xl font-bold leading-none text-white">
                  {Math.max(bestStars, stars)}
                </div>
              </div>
            </div>

            {/* Top-right Controls */}
            <div className="pointer-events-auto flex items-center gap-2">
              <button
                type="button"
                tabIndex={-1}
                onClick={(e) => {
                  e.currentTarget.blur();
                  setMuted((m) => !m);
                }}
                aria-label={muted ? 'Zapnout zvuk' : 'Ztlumit zvuk'}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1f0b18]/75 text-white transition-colors hover:bg-[#be123c]"
              >
                {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </button>
              <button
                type="button"
                tabIndex={-1}
                onClick={(e) => {
                  e.currentTarget.blur();
                  setMode('paused');
                }}
                aria-label="Pozastavit hru"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1f0b18]/75 text-white transition-colors hover:bg-[#be123c]"
              >
                <Pause className="h-4 w-4" />
              </button>
              <button
                type="button"
                tabIndex={-1}
                onClick={(e) => {
                  e.currentTarget.blur();
                  onClose();
                }}
                aria-label="Ukončit hru a vrátit se k učení"
                className="flex h-10 items-center gap-1.5 rounded-xl bg-[#1f0b18]/75 px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#be123c]"
              >
                <X className="h-4 w-4" />
                <span className="hidden sm:inline">Zpět k testu</span>
              </button>
            </div>
          </div>

          {/* Gentle breathing rhythm prompt at bottom */}
          <div className="flex justify-center">
            <div className="rounded-xl bg-[#1f0b18]/65 px-5 py-2 text-sm font-medium text-[#ffe0e8]">
              Dýchej zhluboka · <span className="text-white">{breathText}</span>
            </div>
          </div>
        </div>
      )}

      {/* Paused Modal */}
      {mode === 'paused' && (
        <div className="fixed inset-0 flex items-center justify-center bg-[#180812]/70 p-4">
          <div className="w-full max-w-sm rounded-2xl border border-[#fec2d2]/30 bg-[#2e1224] p-7 text-center text-white shadow-2xl">
            <h2 className="font-[Outfit] text-2xl font-bold">Chvilka pauzy</h2>
            <p className="mt-2 text-sm text-[#ffe0e8]">
              Nasbíráno <strong className="tabular-nums">{stars}</strong> hvězd a{' '}
              <strong className="tabular-nums">{hearts}</strong> srdíček.
            </p>
            <div className="mt-6 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => setMode('playing')}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#e11d48] py-3 text-sm font-semibold text-white hover:bg-[#be123c]"
              >
                <Play className="h-4 w-4 fill-current" />
                <span>Pokračovat v letu</span>
              </button>
              <button
                type="button"
                onClick={startFlight}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white/12 py-3 text-sm font-semibold text-white hover:bg-white/20"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Začít znovu</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="w-full rounded-xl py-2.5 text-sm font-medium text-[#fec2d2] hover:text-white"
              >
                Zpět k učení
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
