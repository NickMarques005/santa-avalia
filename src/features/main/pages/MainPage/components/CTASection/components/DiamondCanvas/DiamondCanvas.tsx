import { useEffect, useRef } from 'react';
import { DiamondCanvasProps } from './types';

const FILL_COLOR   = '176, 48, 96';
const STROKE_COLOR = '255, 140, 170';
const INNER_COLOR  = '255, 96, 144';

// Tile size varia por breakpoint: mobile vê menos tiles → cada um é maior e
// mais aparente, compensando o tamanho reduzido da tela
const getTileSize = () => {
  const w = window.innerWidth;
  if (w <= 480) return 72;   // mobile pequeno — losangos bem grandes
  if (w <= 768) return 62;   // mobile grande
  return 52;                 // tablet+desktop
};

const DiamondCanvas = ({ className }: DiamondCanvasProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId    = 0;
    let gridSize = getTileSize();
    let startTime = performance.now();

    const resize = () => {
      gridSize = getTileSize();
      const dpr = devicePixelRatio;
      const { width, height } = canvas.getBoundingClientRect();
      canvas.width  = width  * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (now: number) => {
      const dpr = devicePixelRatio;
      const W   = canvas.width  / dpr;
      const H   = canvas.height / dpr;
      const t   = (now - startTime) / 1000;

      ctx.clearRect(0, 0, W, H);

      const GRID_W = gridSize;
      const GRID_H = gridSize;
      const HALF_W = GRID_W / 2;
      const HALF_H = GRID_H / 2;

      const cx   = W / 2;
      const cy   = H * 0.52;
      const maxR = Math.sqrt(cx * cx + cy * cy) * 1.1;

      const cols = Math.ceil(W / GRID_W) + 2;
      const rows = Math.ceil(H / GRID_H) + 2;

      for (let row = -1; row < rows; row++) {
        for (let col = -1; col < cols; col++) {
          const tx = col * GRID_W + HALF_W;
          const ty = row * GRID_H + HALF_H;

          const dx   = tx - cx;
          const dy   = ty - cy;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const n    = Math.min(dist / maxR, 1);

          const sphere  = Math.pow(Math.cos(n * Math.PI * 0.5), 2);
          const wave    = Math.sin(t * 0.9 - dist * 0.022) * 0.5 + 0.5;
          const breath  = 0.75 + wave * 0.25;
          const scale   = (0.35 + sphere * 0.65) * breath;
          const alpha   = sphere * breath;

          if (alpha < 0.02) continue;

          const hw = HALF_W * scale;
          const hh = HALF_H * scale;

          const fillAlpha   = alpha * 0.16;
          const strokeAlpha = alpha * 0.48;
          const strokeW     = 0.6 + sphere * 1.0;

          ctx.beginPath();
          ctx.moveTo(tx,      ty - hh);
          ctx.lineTo(tx + hw, ty      );
          ctx.lineTo(tx,      ty + hh);
          ctx.lineTo(tx - hw, ty      );
          ctx.closePath();

          ctx.fillStyle   = `rgba(${FILL_COLOR}, ${fillAlpha})`;
          ctx.strokeStyle = `rgba(${STROKE_COLOR}, ${strokeAlpha})`;
          ctx.lineWidth   = strokeW;
          ctx.fill();
          ctx.stroke();

          if (sphere > 0.25) {
            const iw = hw * 0.48;
            const ih = hh * 0.48;
            const innerAlpha = (sphere - 0.25) * (1 / 0.75) * breath * 0.22;

            ctx.beginPath();
            ctx.moveTo(tx,      ty - ih);
            ctx.lineTo(tx + iw, ty      );
            ctx.lineTo(tx,      ty + ih);
            ctx.lineTo(tx - iw, ty      );
            ctx.closePath();

            ctx.strokeStyle = `rgba(${INNER_COLOR}, ${innerAlpha})`;
            ctx.lineWidth   = 0.5;
            ctx.stroke();
          }
        }
      }

      rafId = requestAnimationFrame(draw);
    };

    resize();
    startTime = performance.now();
    rafId = requestAnimationFrame(draw);

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      aria-hidden="true"
    />
  );
};

export default DiamondCanvas;