import { useEffect, useRef } from "react";
import styles from "./CtaWaterSurface.module.scss";
import { createWaterRenderer, type WaterRenderer } from "./waterRenderer";
import type { WaterCanvasProps } from "./types";

// Chunk lazy: só carrega quando a CTA se aproxima e o shader é permitido
const WaterCanvas = ({ tuning, frozenTime, fadeX, onReady, onFail }: WaterCanvasProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rendererRef = useRef<WaterRenderer | null>(null);
  const initialTuningRef = useRef(tuning);

  useEffect(() => {
    if (!canvasRef.current) return;
    const renderer = createWaterRenderer(canvasRef.current, initialTuningRef.current, { onReady, onFail });
    rendererRef.current = renderer;
    return () => {
      renderer?.destroy();
      rendererRef.current = null;
    };
  }, [onReady, onFail]);

  useEffect(() => {
    rendererRef.current?.setTuning(tuning);
  }, [tuning]);

  useEffect(() => {
    rendererRef.current?.setFrozenTime(frozenTime);
  }, [frozenTime]);

  useEffect(() => {
    rendererRef.current?.setFadeX(fadeX);
  }, [fadeX]);

  return <canvas ref={canvasRef} className={styles.canvas} />;
};

export default WaterCanvas;
