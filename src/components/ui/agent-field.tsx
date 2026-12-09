'use client';

import { useEffect, useRef } from 'react';

/**
 * Decorative background for the hero: a small multi-agent simulation.
 * Agents steer toward goals, link to nearby agents, and pick a new goal on arrival.
 * Pauses when off screen or in a background tab; draws one still frame for reduced motion.
 */

interface Agent {
  x: number;
  y: number;
  vx: number;
  vy: number;
  gx: number;
  gy: number;
}

const LINK_DISTANCE = 120;

export default function AgentField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let agents: Agent[] = [];
    let frame = 0;
    let visible = true;

    const randomGoal = () => ({ gx: Math.random() * width, gy: Math.random() * height });

    const resize = () => {
      // Mobile browsers fire resize when the URL bar hides; only rebuild when the width changes.
      if (canvas.clientWidth === width && agents.length) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.max(18, Math.min(56, Math.round((width * height) / 22000)));
      agents = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: 0,
        vy: 0,
        ...randomGoal(),
      }));
    };

    const step = () => {
      for (const a of agents) {
        const dx = a.gx - a.x;
        const dy = a.gy - a.y;
        const dist = Math.hypot(dx, dy) || 1;
        if (dist < 12) Object.assign(a, randomGoal());
        a.vx = a.vx * 0.96 + (dx / dist) * 0.025;
        a.vy = a.vy * 0.96 + (dy / dist) * 0.025;
        a.x += a.vx;
        a.y += a.vy;
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < agents.length; i++) {
        for (let j = i + 1; j < agents.length; j++) {
          const d = Math.hypot(agents[i].x - agents[j].x, agents[i].y - agents[j].y);
          if (d < LINK_DISTANCE) {
            ctx.strokeStyle = `rgba(37, 99, 235, ${0.16 * (1 - d / LINK_DISTANCE)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(agents[i].x, agents[i].y);
            ctx.lineTo(agents[j].x, agents[j].y);
            ctx.stroke();
          }
        }
      }
      for (const a of agents) {
        ctx.fillStyle = 'rgba(37, 99, 235, 0.45)';
        ctx.beginPath();
        ctx.arc(a.x, a.y, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = () => {
      if (visible && !document.hidden) {
        step();
        draw();
      }
      frame = requestAnimationFrame(loop);
    };

    resize();
    if (reduceMotion) {
      draw();
    } else {
      frame = requestAnimationFrame(loop);
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    observer.observe(canvas);
    const onResize = () => {
      resize();
      if (reduceMotion) draw();
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="agent-field" aria-hidden="true" />;
}
