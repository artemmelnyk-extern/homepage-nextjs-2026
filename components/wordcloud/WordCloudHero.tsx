"use client";

import { useEffect, useMemo, useRef, useState } from 'react';
import cloud from 'd3-cloud';
import { getLocalSearchIndex } from "@lib/client/utils";
import { getWordCloudConfig, type WordCloudConfig } from "@lib/client/wordCloudConfig";

// Simple English stopwords list to keep the cloud meaningful
const STOPWORDS = new Set([
  'the','a','an','and','or','of','to','in','on','for','with','by','from','as','at','is','are','was','were','be','been','being','this','that','these','those','it','its','into','via','using','use','your','you','we','our','their','they','i','my','me','he','she','his','her','them','but','not','so','than','then','over','under','up','down','out','about','across','more','most','less','least','very'
]);

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s+-]/g, ' ')
    .split(/\s+/)
    .filter(w => w.length > 2 && !STOPWORDS.has(w));
}

type Word = { text: string; value: number };

type WordCloudHeroProps = {
  palette?: string[];
  useGradient?: boolean;
  gradient?: { from: string; to: string };
  animationSpeed?: number; // pixels per second
};

type AnimatedWord = {
  text: string;
  value: number;
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  size: number;
  colorIndex: number;
  velocityX: number;
  velocityY: number;
};

export default function WordCloudHero({
  palette: paletteProp,
  useGradient = false,
  gradient = { from: '#0ea5e9', to: '#6366f1' },
  animationSpeed = 20,
}: WordCloudHeroProps) {
  const [ready, setReady] = useState(false);
  const [config, setConfig] = useState<WordCloudConfig>({ ease: 0.05, driftEnabled: false, driftStrength: 0.5, shuffleInterval: 7 });
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animatedWordsRef = useRef<AnimatedWord[]>([]);
  const animationFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);
  const lastShuffleRef = useRef<number>(0);

  useEffect(() => { 
    setReady(true);
    setConfig(getWordCloudConfig());

    const handleConfigChange = () => {
      setConfig(getWordCloudConfig());
    };

    window.addEventListener('wordcloud-config-changed', handleConfigChange);
    return () => window.removeEventListener('wordcloud-config-changed', handleConfigChange);
  }, []);

  const words = useMemo<Word[]>(() => {
    const idx = getLocalSearchIndex() as Array<{title:string; description:string}>;
    const freq: Record<string, number> = {};

    idx.forEach(item => {
      const titleTokens = tokenize(item.title || "");
      const descTokens = tokenize(item.description || "");
      titleTokens.forEach(w => { freq[w] = (freq[w] || 0) + 3; });
      descTokens.forEach(w => { freq[w] = (freq[w] || 0) + 1; });
    });

    return Object.entries(freq)
      .sort((a,b) => b[1] - a[1])
      .slice(0, 120)
      .map(([text, value]) => ({ text, value }));
  }, []);

  useEffect(() => {
    if (!ready || !containerRef.current || !canvasRef.current) return;

    const container = containerRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    let width = container.clientWidth;
    let height = container.clientHeight;
    let shouldRegenerate = true;

    // Determine palette with dark-mode awareness
    const isDark = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const defaultPaletteLight = ['#0ea5e9','#6366f1','#22c55e','#f59e0b','#ef4444','#14b8a6'];
    const defaultPaletteDark = ['#38bdf8','#818cf8','#34d399','#fbbf24','#f87171','#2dd4bf'];
    const palette = paletteProp && paletteProp.length > 0 ? paletteProp : (isDark ? defaultPaletteDark : defaultPaletteLight);

    // Color helpers for gradient
    const hexToRgb = (hex: string) => {
      const clean = hex.replace('#','');
      const bigint = parseInt(clean.length === 3 ? clean.split('').map(c=>c+c).join('') : clean, 16);
      const r = (bigint >> 16) & 255;
      const g = (bigint >> 8) & 255;
      const b = bigint & 255;
      return { r, g, b };
    };
    const rgbToHex = (r: number, g: number, b: number) => {
      const toHex = (n: number) => n.toString(16).padStart(2, '0');
      return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
    };
    const interpolateHex = (a: string, b: string, t: number) => {
      const c1 = hexToRgb(a);
      const c2 = hexToRgb(b);
      const r = Math.round(c1.r + (c2.r - c1.r) * t);
      const g = Math.round(c1.g + (c2.g - c1.g) * t);
      const b_ = Math.round(c1.b + (c2.b - c1.b) * t);
      return rgbToHex(r, g, b_);
    };

    const getColorForWord = (w: AnimatedWord, min: number, max: number) => {
      if (useGradient) {
        const t = max === min ? 0.5 : (w.value - min) / (max - min);
        return interpolateHex(gradient.from, gradient.to, t);
      } else {
        return palette[w.colorIndex % palette.length];
      }
    };

    const min = Math.min(...words.map(w => w.value));
    const max = Math.max(...words.map(w => w.value));
    const calcSize = (v: number) => {
      if (max === min) return 24;
      return 12 + (36 * (v - min)) / (max - min);
    };

    function regenerateLayout() {
      shouldRegenerate = false;
      const layout = cloud<Word>()
        .size([width, height])
        .words(words.map(w => ({ ...w })))
        .padding(2)
        .rotate(() => 0)
        .font('Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial')
        .fontSize((d: any) => calcSize(d.value))
        .on('end', (layoutWords: any[]) => {
          // Initialize or update animated words with new targets
          if (animatedWordsRef.current.length === 0) {
            // First init: place words at target positions
            animatedWordsRef.current = layoutWords.map((w, i) => ({
              text: w.text,
              value: w.value,
              x: w.x || 0,
              y: w.y || 0,
              targetX: w.x || 0,
              targetY: w.y || 0,
              size: w.size || 12,
              colorIndex: i,
              velocityX: 0,
              velocityY: 0,
            }));
          } else {
            // Update targets for existing words, add new or remove missing
            const newMap = new Map(layoutWords.map(w => [w.text, w]));
            const oldMap = new Map(animatedWordsRef.current.map(w => [w.text, w]));

            const updated: AnimatedWord[] = [];
            layoutWords.forEach((lw, i) => {
              const existing = oldMap.get(lw.text);
              if (existing) {
                updated.push({
                  ...existing,
                  targetX: lw.x || 0,
                  targetY: lw.y || 0,
                  size: lw.size || 12,
                  value: lw.value,
                });
              } else {
                // New word: start at target
                updated.push({
                  text: lw.text,
                  value: lw.value,
                  x: lw.x || 0,
                  y: lw.y || 0,
                  targetX: lw.x || 0,
                  targetY: lw.y || 0,
                  size: lw.size || 12,
                  colorIndex: i,
                  velocityX: 0,
                  velocityY: 0,
                });
              }
            });
            animatedWordsRef.current = updated;
          }
        });
      layout.start();
    }

    function animate(currentTime: number) {
      if (lastTimeRef.current === 0) lastTimeRef.current = currentTime;
      const deltaTime = (currentTime - lastTimeRef.current) / 1000; // seconds
      lastTimeRef.current = currentTime;

      // Check if we should shuffle (regenerate layout)
      if (config.shuffleInterval > 0 && (currentTime - lastShuffleRef.current) / 1000 > config.shuffleInterval) {
        lastShuffleRef.current = currentTime;
        shouldRegenerate = true;
        regenerateLayout();
      }

      // Update positions with configurable smooth easing
      animatedWordsRef.current.forEach(w => {
        const dx = w.targetX - w.x;
        const dy = w.targetY - w.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist > 0.5) {
          // Smoothly move toward target with configurable ease
          w.x += dx * config.ease;
          w.y += dy * config.ease;
        } else {
          w.x = w.targetX;
          w.y = w.targetY;
        }

        // Apply drift if enabled
        if (config.driftEnabled) {
          const driftX = (Math.random() - 0.5) * config.driftStrength * deltaTime * 10;
          const driftY = (Math.random() - 0.5) * config.driftStrength * deltaTime * 10;
          w.x += driftX;
          w.y += driftY;
        }
      });

      // Render
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      const context = ctx as CanvasRenderingContext2D;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.clearRect(0, 0, width, height);

      animatedWordsRef.current.forEach(w => {
        context.save();
        context.translate(w.x + width / 2, w.y + height / 2);
        context.textAlign = 'center';
        context.textBaseline = 'middle';
        context.font = `${Math.floor(w.size)}px Inter, ui-sans-serif`;
        context.fillStyle = getColorForWord(w, min, max);
        context.fillText(w.text, 0, 0);
        context.restore();
      });

      animationFrameRef.current = requestAnimationFrame(animate);
    }

    function onResize() {
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;
      if (Math.abs(newWidth - width) > 10 || Math.abs(newHeight - height) > 10) {
        width = newWidth;
        height = newHeight;
        shouldRegenerate = true;
      }
      if (shouldRegenerate) {
        regenerateLayout();
      }
    }

    const ro = new ResizeObserver(onResize);
    ro.observe(container);

    regenerateLayout();
    lastTimeRef.current = 0;
    lastShuffleRef.current = performance.now();
    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      ro.disconnect();
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    };
  }, [ready, words, useGradient, gradient, paletteProp, animationSpeed, config]);

  if (!ready) return null;

  return (
    <div ref={containerRef} className="bg-white w-full h-full">
      <canvas ref={canvasRef} className="w-full h-full" />
    </div>
  );
}
