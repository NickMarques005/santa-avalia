import { useEffect, useRef } from "react";
import clsx from "clsx";
import styles from "./ShaderCanvas.module.scss";
import { registerShader, type ShaderHandle } from "./shaderRenderer";
import type { ShaderCanvasProps, ShaderTuningBase } from "./types";

// Canvas de um shader do renderer compartilhado (ver shaderRenderer). Entra por
// cima do fundo em CSS de quem usa, que segue como fallback (sem WebGL2,
// contexto perdido) e cobre o fade-in do primeiro frame. O programa é fixo
// durante a vida do componente; `tuning` pode mudar à vontade (memoize)
const ShaderCanvas = <T extends ShaderTuningBase>({ program, tuning, className, style }: ShaderCanvasProps<T>) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const handleRef = useRef<ShaderHandle<T> | null>(null);
  const initialRef = useRef({ program, tuning });

  useEffect(() => {
    if (!canvasRef.current) return;
    const handle = registerShader(canvasRef.current, initialRef.current.program, initialRef.current.tuning);
    handleRef.current = handle;
    return () => {
      handle?.destroy();
      handleRef.current = null;
    };
  }, []);

  useEffect(() => {
    handleRef.current?.setTuning(tuning);
  }, [tuning]);

  return <canvas ref={canvasRef} className={clsx(styles.canvas, className)} style={style} data-shader aria-hidden />;
};

export default ShaderCanvas;
