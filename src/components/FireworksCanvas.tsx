import React, { useRef, useEffect, useImperativeHandle, forwardRef } from 'react';

export interface FireworksHandle {
  spawnExplosion: (x: number, y: number, colorCount?: number) => void;
  spawnRocket: () => void;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  alpha: number;
  decay: number;
  gravity: number;
  trail: { x: number; y: number }[];
}

interface Rocket {
  x: number;
  y: number;
  tx: number; // target x
  ty: number; // target y
  vx: number;
  vy: number;
  color: string;
  size: number;
  trail: { x: number; y: number }[];
}

const COLORS = [
  '#FF124F', // neon pink
  '#FF00A0', // neon pink/magenta
  '#FE75FE', // lavender pastel
  '#7B2CBF', // vibrant violet
  '#00F5D4', // neon teal
  '#00BBF9', // bright blue
  '#FFD166', // warm yellow
  '#FF9F1C', // pumpkin orange
  '#39FF14', // neon lime
];

export const FireworksCanvas = forwardRef<FireworksHandle, {}>((_props, ref) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rocketsRef = useRef<Rocket[]>([]);

  // Expose the helper functions to the parent
  useImperativeHandle(ref, () => ({
    spawnExplosion: (x: number, y: number, colorCount: number = 40) => {
      createExplosion(x, y, colorCount);
    },
    spawnRocket: () => {
      createRocket();
    }
  }));

  const createExplosion = (x: number, y: number, count: number = 40) => {
    const particles = particlesRef.current;
    const baseColor = COLORS[Math.floor(Math.random() * COLORS.length)];
    const secondaryColor = COLORS[Math.floor(Math.random() * COLORS.length)];

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 6 + 1.5;
      const color = Math.random() > 0.4 ? baseColor : secondaryColor;
      particles.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        color: color,
        size: Math.random() * 3 + 1.5,
        alpha: 1.0,
        decay: Math.random() * 0.015 + 0.008,
        gravity: 0.07,
        trail: []
      });
    }
  };

  const createRocket = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const startX = Math.random() * (canvas.width - 200) + 100;
    const endX = startX + (Math.random() * 100 - 50);
    const endY = Math.random() * (canvas.height * 0.4) + canvas.height * 0.15; // explode in top half

    const dx = endX - startX;
    const dy = endY - canvas.height;
    const steps = 60 + Math.random() * 20;

    rocketsRef.current.push({
      x: startX,
      y: canvas.height,
      tx: endX,
      ty: endY,
      vx: dx / steps,
      vy: dy / steps,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      size: 3,
      trail: [],
    });
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Initial rockets loop
    let rocketTimer: number;
    const startRocketScheduler = () => {
      rocketTimer = window.setInterval(() => {
        // Only launch rockets occasionally
        if (Math.random() > 0.4) {
          createRocket();
        }
      }, 1000);
    };
    startRocketScheduler();

    let animationFrameId: number;

    const tick = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.15)'; // trails effect
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // 1. Update and Render Rockets
      const rockets = rocketsRef.current;
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.x += r.vx;
        r.y += r.vy;

        // Add to rocket trail
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 8) r.trail.shift();

        // Draw trail
        ctx.beginPath();
        ctx.strokeStyle = r.color;
        ctx.lineWidth = r.size;
        ctx.lineCap = 'round';
        if (r.trail.length > 0) {
          ctx.moveTo(r.trail[0].x, r.trail[0].y);
          for (let k = 1; k < r.trail.length; k++) {
            ctx.lineTo(r.trail[k].x, r.trail[k].y);
          }
        }
        ctx.stroke();

        // Flare spark at rocket tip
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.size * 1.5, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();

        // Check target arrival or upward exhaustion
        if (r.vy >= 0 || r.y <= r.ty) {
          createExplosion(r.x, r.y, 50);
          rockets.splice(i, 1);
        }
      }

      // 2. Update and Render Particles
      const particles = particlesRef.current;
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.alpha -= p.decay;

        // Velocity friction
        p.vx *= 0.98;
        p.vy *= 0.98;

        // Add trail
        p.trail.push({ x: p.x, y: p.y });
        if (p.trail.length > 5) p.trail.shift();

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        // Draw particle trail
        ctx.beginPath();
        ctx.strokeStyle = p.color;
        const globalAlpha = ctx.globalAlpha;
        ctx.globalAlpha = p.alpha;
        ctx.lineWidth = p.size;
        ctx.lineCap = 'round';
        if (p.trail.length > 0) {
          ctx.moveTo(p.trail[0].x, p.trail[0].y);
          for (let k = 1; k < p.trail.length; k++) {
            ctx.lineTo(p.trail[k].x, p.trail[k].y);
          }
        }
        ctx.stroke();

        // Draw core spark
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 0.8, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();

        ctx.globalAlpha = globalAlpha; // restore
      }

      animationFrameId = requestAnimationFrame(tick);
    };

    tick();

    // Canvas click triggers explosion
    const handleCanvasClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const clickY = e.clientY - rect.top;
      createExplosion(clickX, clickY, 60);

      // Play soft pop sound too
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        // Trigger a tiny synthesizer pop
        try {
          const tempCtx = new AudioCtx();
          const osc = tempCtx.createOscillator();
          const gain = tempCtx.createGain();
          osc.type = Math.random() > 0.5 ? 'sine' : 'triangle';
          osc.frequency.setValueAtTime(Math.random() * 300 + 150, tempCtx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(1, tempCtx.currentTime + 0.15);
          gain.gain.setValueAtTime(0.08, tempCtx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.0001, tempCtx.currentTime + 0.15);
          osc.connect(gain);
          gain.connect(tempCtx.destination);
          osc.start();
          osc.stop(tempCtx.currentTime + 0.15);
        } catch (_err) {}
      }
    };

    canvas.addEventListener('click', handleCanvasClick);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      clearInterval(rocketTimer);
      cancelAnimationFrame(animationFrameId);
      if (canvas) {
        canvas.removeEventListener('click', handleCanvasClick);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="custom-fireworks-canvas"
      className="absolute top-0 left-0 w-full h-full pointer-events-auto cursor-crosshair z-0"
    />
  );
});
