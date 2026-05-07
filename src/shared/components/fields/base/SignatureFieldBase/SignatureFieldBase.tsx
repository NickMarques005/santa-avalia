import React, { useRef, useState, useEffect } from "react";
import clsx from "clsx";
import styles from "./SignatureFieldBase.module.scss";
import { BaseFieldProps } from "@/shared/types/components/base-fields.types";

const SignatureFieldBase: React.FC<BaseFieldProps> = ({
  id,
  question,
  isRequired = false,
  disabled = false,
  value,
  onChange,
  error,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasSignature, setHasSignature] = useState(false);

  // setup canvas pixel ratio
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const ratio = window.devicePixelRatio || 1;
    const { width, height } = canvas.getBoundingClientRect();
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.scale(ratio, ratio);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
  }, []);

  useEffect(() => {
    if (!value || !canvasRef.current) return;
    const img = new Image();
    img.onload = () => {
      const canvas = canvasRef.current!;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      // draw scaled into canvas area
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const ratio = window.devicePixelRatio || 1;
      ctx.drawImage(img, 0, 0, canvas.width / ratio, canvas.height / ratio);
      setHasSignature(true);
    };
    img.src = value;
  }, [value]);

  const getPos = (e: any) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    if ("touches" in e && e.touches.length) {
      return { x: e.touches[0].clientX - rect.left, y: e.touches[0].clientY - rect.top };
    }
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    if (disabled) return;
    setIsDrawing(true);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const pos = getPos(e);
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing || disabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const pos = getPos(e);
    ctx.lineTo(pos.x, pos.y);
    ctx.strokeStyle = "#000";
    ctx.lineWidth = 2;
    ctx.stroke();
    setHasSignature(true);
  };

  const stopDrawing = () => {
    setIsDrawing(false);
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (hasSignature) {
      const dataUrl = canvas.toDataURL();
      onChange?.(dataUrl);
    }
  };

  const clearSignature = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasSignature(false);
    onChange?.("");
  };

  return (
    <div className={clsx(styles.fieldWrapper, disabled && styles.disabled)}>
      {question && (
        <label className={styles.label}>
          <span className={styles.questionText}>{question}</span>
          {isRequired && <span className={styles.required} aria-hidden>*</span>}
        </label>
      )}

      <div className={clsx(styles.canvasContainer, error && styles.canvasError)}>
        <canvas
          ref={canvasRef}
          id={id}
          className={styles.canvas}
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          onTouchStart={startDrawing}
          onTouchMove={draw}
          onTouchEnd={stopDrawing}
        />
        {!hasSignature && !disabled && <div className={styles.placeholder}>Assine aqui</div>}
      </div>

      {hasSignature && (
        <button type="button" onClick={clearSignature} className={styles.clearButton} disabled={disabled}>Limpar assinatura</button>
      )}

      {error ? <div className={styles.feedback}>{error}</div> : null}
    </div>
  );
};

export default SignatureFieldBase;
