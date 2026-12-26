import {useEffect, useRef, type ReactNode} from 'react';

import styles from './styles.module.css';

/**
 * Animated neuron background, ported from the Hardware and Software Platform website
 * (`assets/js/neurons.js`). It covers the whole window, behind the content of every page.
 *
 * Neurons drift and slowly rotate, nearby ones are joined by curved axons, and they fire
 * either spontaneously or when the pointer comes close: a spark then travels the axon.
 *
 * Shapes that look the same are collected into one path and drawn with a single stroke/fill,
 * and it redraws 24 times a second, so it does not take time from the rest of the page.
 */

/** Redraw interval; the drift is slow, so this looks the same as 60 fps. */
const FRAME_MS = 1000 / 24;
/** Upper limit for very large screens. */
const MAX_NEURONS = 140;
/** Larger screens draw at a lower resolution. */
const MAX_PIXELS = 1536 * 864;
/** One neuron per this many square pixels. */
const AREA_PER_NEURON = 15000;
/** Opacity steps for the connections. */
const LEVELS = 8;
/** Distance within which the pointer excites a neuron. */
const MOUSE_RADIUS = 120;
const TAU = Math.PI * 2;

/** `r, g, b` triplets. The light ones are the colours of the website. */
const THEMES = {
  light: {ink: '15, 23, 42', body: '248, 250, 252', spark: '14, 165, 233'},
  dark: {ink: '148, 163, 184', body: '30, 41, 59', spark: '56, 189, 248'},
};

type Neuron = {
  id: number;
  size: number;
  /** Dendrites as x1, y1, x2, y2 around the cell body. */
  lines: number[];
  x: number;
  y: number;
  vx: number;
  vy: number;
  rotation: number;
  spin: number;
  firing: boolean;
  progress: number;
  cooldown: number;
};

function makeNeuron(id: number, width: number, height: number): Neuron {
  const size = Math.random() * 1.5 + 1.2;
  const count = Math.floor(Math.random() * 4) + 4; // 4 to 7 dendrites
  const lines: number[] = [];
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * TAU + (Math.random() * 0.5 - 0.25);
    const length = Math.random() * size * 6 + size * 4;
    const branchAngle =
      angle + (Math.random() > 0.5 ? 1 : -1) * (Math.random() * 0.5 + 0.2);
    const branchPos = length * (Math.random() * 0.4 + 0.4);
    const branchLength = length * (Math.random() * 0.5 + 0.3);
    const bx = Math.cos(angle) * branchPos;
    const by = Math.sin(angle) * branchPos;
    lines.push(0, 0, Math.cos(angle) * length, Math.sin(angle) * length);
    lines.push(
      bx,
      by,
      bx + Math.cos(branchAngle) * branchLength,
      by + Math.sin(branchAngle) * branchLength,
    );
  }
  return {
    id,
    size,
    lines,
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.4,
    vy: (Math.random() - 0.5) * 0.4,
    rotation: Math.random() * TAU,
    spin: (Math.random() - 0.5) * 0.01,
    firing: false,
    progress: 0,
    cooldown: Math.random() * 300 + 100,
  };
}

export default function NeuralBackground(): ReactNode {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) {
      return undefined;
    }

    let width = 0;
    let height = 0;
    let neurons: Neuron[] = [];
    let colors = THEMES.light;
    let frameId: number | null = null;
    let resizeTimer: ReturnType<typeof setTimeout> | undefined;
    let last = 0;

    // The pointer acts as a stimulus. `null` means "outside the window".
    let mouse: {x: number; y: number} | null = null;

    function setup() {
      width = window.innerWidth;
      height = window.innerHeight;
      // CSS stretches the canvas back to full size
      const scale = Math.min(1, Math.sqrt(MAX_PIXELS / (width * height)));
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      ctx.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
      const count = Math.min(MAX_NEURONS, (width * height) / AREA_PER_NEURON);
      neurons = [];
      for (let i = 0; i < count; i++) {
        neurons.push(makeNeuron(i, width, height));
      }
    }

    /** `k` is the elapsed time in 1/60 s steps. */
    function move(n: Neuron, k: number) {
      n.x += n.vx * k;
      n.y += n.vy * k;
      n.rotation += n.spin * k;
      if (n.x > width) {
        n.vx = -Math.abs(n.vx);
      } else if (n.x < 0) {
        n.vx = Math.abs(n.vx);
      }
      if (n.y > height) {
        n.vy = -Math.abs(n.vy);
      } else if (n.y < 0) {
        n.vy = Math.abs(n.vy);
      }

      if (n.firing) {
        n.progress += 0.015 * k;
        if (n.progress >= 1) {
          n.firing = false;
          n.progress = 0;
          n.cooldown = Math.random() * 200 + 100;
        }
      } else if (n.cooldown > 0) {
        n.cooldown -= k;
      } else {
        const near =
          mouse !== null &&
          (mouse.x - n.x) ** 2 + (mouse.y - n.y) ** 2 < MOUSE_RADIUS ** 2;
        if (near || Math.random() < 0.003 * k) {
          n.firing = true;
        }
      }
    }

    function drawConnections() {
      const max = (width / 10) * (height / 10);
      const reach = Math.sqrt(max);
      const curves = Array.from({length: LEVELS}, () => new Path2D());
      const sparks = Array.from({length: LEVELS}, () => new Path2D());
      const byX = neurons.slice().sort((a, b) => a.x - b.x);

      for (let a = 0; a < byX.length; a++) {
        for (let b = a + 1; b < byX.length && byX[b].x - byX[a].x < reach; b++) {
          const p = byX[a];
          const q = byX[b];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const distSq = dx * dx + dy * dy;
          if (distSq >= max) {
            continue;
          }
          const opacity = 1 - distSq / max;
          const level = Math.min(LEVELS - 1, Math.floor(opacity * LEVELS));
          const cx = (p.x + q.x) / 2 + dy * 0.15;
          const cy = (p.y + q.y) / 2 - dx * 0.15;
          curves[level].moveTo(p.x, p.y);
          curves[level].quadraticCurveTo(cx, cy, q.x, q.y);

          // A spark travels away from the neuron with the lowest id, when it fires
          const [from, to] = p.id < q.id ? [p, q] : [q, p];
          if (opacity > 0.1 && from.firing) {
            const t = from.progress;
            const u = 1 - t;
            const r = opacity * 2.5;
            const x = u * u * from.x + 2 * u * t * cx + t * t * to.x;
            const y = u * u * from.y + 2 * u * t * cy + t * t * to.y;
            sparks[level].moveTo(x + r, y);
            sparks[level].arc(x, y, r, 0, TAU);
          }
        }
      }

      for (let i = 0; i < LEVELS; i++) {
        const o = (i + 0.5) / LEVELS;
        ctx.strokeStyle = `rgba(${colors.ink}, ${o * 0.3})`;
        ctx.lineWidth = o * 1.5;
        ctx.stroke(curves[i]);
      }
      for (let i = 0; i < LEVELS; i++) {
        ctx.fillStyle = `rgba(${colors.spark}, ${Math.min(1, (i + 0.5) / LEVELS + 0.2)})`;
        ctx.fill(sparks[i]);
      }
    }

    function drawNeurons(firing: boolean) {
      const dendrites = new Path2D();
      const bodies = new Path2D();
      const nuclei = new Path2D();
      for (const n of neurons) {
        if (n.firing !== firing) {
          continue;
        }
        const c = Math.cos(n.rotation);
        const s = Math.sin(n.rotation);
        const l = n.lines;
        for (let i = 0; i < l.length; i += 4) {
          dendrites.moveTo(n.x + l[i] * c - l[i + 1] * s, n.y + l[i] * s + l[i + 1] * c);
          dendrites.lineTo(
            n.x + l[i + 2] * c - l[i + 3] * s,
            n.y + l[i + 2] * s + l[i + 3] * c,
          );
        }
        // Slightly irregular cell body
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * TAU;
          const r = n.size * 2.5 + Math.sin(a * 3 + n.rotation * 2) * 1.5;
          const x = n.x + Math.cos(a + n.rotation) * r;
          const y = n.y + Math.sin(a + n.rotation) * r;
          if (i === 0) {
            bodies.moveTo(x, y);
          } else {
            bodies.lineTo(x, y);
          }
        }
        bodies.closePath();
        nuclei.moveTo(n.x + n.size, n.y);
        nuclei.arc(n.x, n.y, n.size, 0, TAU);
      }

      const line = firing ? colors.spark : colors.ink;
      ctx.lineWidth = 1;
      ctx.strokeStyle = `rgba(${line}, ${firing ? 0.6 : 0.15})`;
      ctx.stroke(dendrites);
      ctx.fillStyle = firing ? `rgba(${colors.spark}, 0.2)` : `rgba(${colors.body}, 0.9)`;
      ctx.fill(bodies);
      ctx.lineWidth = 0.5;
      ctx.strokeStyle = `rgba(${line}, ${firing ? 0.8 : 0.25})`;
      ctx.stroke(bodies);
      ctx.fillStyle = firing ? `rgb(${colors.spark})` : `rgba(${colors.ink}, 0.6)`;
      ctx.fill(nuclei);
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      drawConnections();
      drawNeurons(false);
      drawNeurons(true);
    }

    function loop(now: number) {
      frameId = requestAnimationFrame(loop);
      const elapsed = now - last;
      if (elapsed < FRAME_MS - 4) {
        return;
      }
      last = now;
      const k = Math.min(elapsed, 100) / (1000 / 60);
      for (const n of neurons) {
        move(n, k);
      }
      draw();
    }

    // Viewers who ask for reduced motion get a single static frame instead of the loop.
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    function start() {
      if (frameId !== null) {
        cancelAnimationFrame(frameId);
        frameId = null;
      }
      draw();
      if (!reducedMotion.matches) {
        frameId = requestAnimationFrame(loop);
      }
    }

    function readTheme() {
      colors =
        document.documentElement.dataset.theme === 'dark' ? THEMES.dark : THEMES.light;
      draw();
    }

    function handleMouseMove(event: MouseEvent) {
      mouse = {x: event.clientX, y: event.clientY};
    }
    function handleMouseOut() {
      mouse = null;
    }
    function handleResize() {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        // Phones fire this when the address bar hides: only start over if the width changed
        if (window.innerWidth === width && Math.abs(window.innerHeight - height) < 150) {
          return;
        }
        setup();
        draw();
      }, 150);
    }

    setup();
    readTheme();
    start();

    // Docusaurus stores the colour mode in the `data-theme` attribute of <html>.
    const themeObserver = new MutationObserver(readTheme);
    themeObserver.observe(document.documentElement, {attributeFilter: ['data-theme']});
    window.addEventListener('mousemove', handleMouseMove, {passive: true});
    window.addEventListener('mouseout', handleMouseOut);
    window.addEventListener('resize', handleResize);
    reducedMotion.addEventListener('change', start);

    return () => {
      clearTimeout(resizeTimer);
      themeObserver.disconnect();
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseout', handleMouseOut);
      window.removeEventListener('resize', handleResize);
      reducedMotion.removeEventListener('change', start);
      if (frameId !== null) {
        cancelAnimationFrame(frameId);
      }
    };
  }, []);

  return <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />;
}
