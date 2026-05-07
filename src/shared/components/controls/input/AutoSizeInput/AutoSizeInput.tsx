import { useRef, useLayoutEffect, useState } from "react";
import { AutoSizeInputProps } from "./types";
import styles from "./AutoSizeInput.module.scss";

function toCssWidth(value: number | string | undefined, fallback: number): string {
  if (value === undefined || value === null) return `${fallback}px`;
  if (typeof value === "number") return `${value}px`;

  const trimmed = value.trim();

  // Se for apenas número como string, adiciona 'px'
  if (/^\d+(\.\d+)?$/.test(trimmed)) return `${trimmed}px`;

  // Se já tiver unidade (%, em, rem, vw, etc.), retorna como está
  return trimmed;
}

function extractNumericValue(value: number | string | undefined, fallback: number): number | null {
  if (value === undefined || value === null) return fallback;
  if (typeof value === "number") return value;

  const trimmed = value.trim();

  // Se for porcentagem ou outra unidade não-px, retorna null (usa CSS puro)
  if (trimmed.includes("%") || trimmed.includes("vw") || trimmed.includes("em") || trimmed.includes("rem")) {
    return null;
  }

  // Extrai número de strings como "200px"
  const numMatch = trimmed.match(/^-?\d+(\.\d+)?/);
  if (!numMatch) return fallback;

  const parsed = parseFloat(numMatch[0]);
  return Number.isFinite(parsed) ? parsed : fallback;
}

export default function AutoSizeInput({
  value,
  minWidth = 200,
  maxWidth = 500,
  style,
  className,
  placeholder,
  onChange,
  ...rest
}: AutoSizeInputProps & React.InputHTMLAttributes<HTMLInputElement>) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const mirrorRef = useRef<HTMLSpanElement | null>(null);
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  // Extrai valores numéricos (se aplicável)
  const numericMin = extractNumericValue(minWidth, 200);
  const numericMax = extractNumericValue(maxWidth, 500);

  // Se minWidth ou maxWidth são porcentagens, desabilita o auto-sizing
  const isPercentageBased = numericMin === null || numericMax === null;

  const [width, setWidth] = useState<number>(numericMin || 200);

  // Função de medição síncrona
  const measureText = (textValue?: string) => {
    if (isPercentageBased) return;

    const mirror = mirrorRef.current;
    const input = inputRef.current;

    if (!mirror || !input) return;

    // Copia os estilos relevantes do input para o mirror
    const computedStyle = window.getComputedStyle(input);

    mirror.style.font = computedStyle.font;
    mirror.style.fontSize = computedStyle.fontSize;
    mirror.style.fontWeight = computedStyle.fontWeight;
    mirror.style.fontFamily = computedStyle.fontFamily;
    mirror.style.letterSpacing = computedStyle.letterSpacing;
    mirror.style.wordSpacing = computedStyle.wordSpacing;
    mirror.style.textTransform = computedStyle.textTransform;
    mirror.style.paddingLeft = computedStyle.paddingLeft;
    mirror.style.paddingRight = computedStyle.paddingRight;

    // Usa o texto fornecido ou o valor atual
    const textToMeasure = String(textValue ?? value ?? placeholder ?? "");
    mirror.textContent = textToMeasure || "M";

    // Force reflow - CRÍTICO para medição precisa
    const measuredWidth = mirror.getBoundingClientRect().width;

    // Buffer para garantir espaço
    const bufferWidth = 2;
    const neededWidth = Math.ceil(measuredWidth) + bufferWidth;

    // Aplica min/max constraints
    const finalWidth = Math.min(numericMax!, Math.max(numericMin!, neededWidth));

    setWidth(finalWidth);
  };

  // useLayoutEffect para medir ANTES do paint
  useLayoutEffect(() => {
    if (!isPercentageBased) {
      measureText();
    }
  }, [value, placeholder, minWidth, maxWidth, isPercentageBased]);

  // Mede no mount
  useLayoutEffect(() => {
    if (!isPercentageBased) {
      measureText();
    }
  }, []);

  // onChange handler que mede ANTES de propagar
  const handleChange: React.ChangeEventHandler<HTMLInputElement> = (e) => {
    const newValue = e.target.value;

    // Mede IMEDIATAMENTE com o novo valor (se não for baseado em porcentagem)
    if (!isPercentageBased) {
      measureText(newValue);
    }

    // Depois propaga o evento
    onChange?.(e);
  };

  // Converte min/max para CSS
  const cssMinWidth = toCssWidth(minWidth, 200);
  const cssMaxWidth = toCssWidth(maxWidth, 500);

  // Se for baseado em porcentagem, usa CSS puro; senão, usa width calculado
  const wrapperStyle = isPercentageBased
    ? {
      width: cssMaxWidth, // Usa maxWidth como width principal
      minWidth: cssMinWidth,
      maxWidth: cssMaxWidth,
    }
    : {
      width: `${width}px`,
      minWidth: cssMinWidth,
      maxWidth: cssMaxWidth,
    };

  return (
    <div
      ref={wrapperRef}
      className={styles.autoSizeInputWrapper}
      style={wrapperStyle}
    >
      <input
        {...rest}
        ref={inputRef}
        value={value}
        placeholder={placeholder}
        className={className}
        style={style}
        onChange={handleChange}
        autoComplete={rest.autoComplete ?? "off"}
      />

      <span ref={mirrorRef} className={styles.mirror} aria-hidden="true" />
    </div>
  );
}