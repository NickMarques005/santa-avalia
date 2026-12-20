import { useEffect, useRef } from "react";
import styles from "./CtaWaterSurface.module.scss";
import { createWaterRenderer } from "./waterRenderer";
import type { WaterCanvasProps } from "./types";

// Chunk lazy: só carrega quando a CTA se aproxima e o shader é permitido
const WaterCanvas = ({ onReady, onFail }: WaterCanvasProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    const renderer = createWaterRenderer(canvasRef.current, { onReady, onFail });
    return () => renderer?.destroy();
  }, [onReady, onFail]);

  return <canvas ref={canvasRef} className={styles.canvas} />;
};

export default WaterCanvas;
