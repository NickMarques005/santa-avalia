import React, { useEffect, useRef } from "react";
import clsx from "clsx";
import styles from "./AutoExpandTextarea.module.scss";
import { AutoExpandTextareaProps } from "./types";

const AutoExpandTextarea: React.FC<AutoExpandTextareaProps> = ({
  value,
  onValueChange,
  onBlur,
  onKeyDown,
  placeholder,
  className,
  fontSize = 16,
  fontWeight = 400,
  fontFamily,
  lineHeight = 1.5,
  color,
  autoFocus = false,
  minRows = 1,
  maxRows,
  disabled = false,
  readOnly = false,
  ...rest
}) => {
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  // Ajusta a altura usando apenas scrollHeight (after reset to auto)
  const adjustHeight = () => {
    const ta = textareaRef.current;
    if (!ta) return;

    // reset para permitir cálculo correto do scrollHeight
    ta.style.height = "auto";

    // opcional: calcular maxHeight se maxRows informado
    let maxHeightPx: number | undefined;
    if (typeof maxRows === "number" && maxRows > 0) {
      const fontSizeValue = typeof fontSize === "number" ? fontSize : parseFloat(getComputedStyle(ta).fontSize || "16");
      const lineHeightValue =
        typeof lineHeight === "number"
          ? lineHeight
          : parseFloat(getComputedStyle(ta).lineHeight || String(fontSizeValue)) / fontSizeValue;

      maxHeightPx = Math.round(fontSizeValue * lineHeightValue * maxRows);
    }

    // leitura do tamanho real necessário
    const needed = ta.scrollHeight;

    // aplica limite se necessário
    const finalHeight = maxHeightPx ? Math.min(needed, maxHeightPx) : needed;

    // aplica altura
    ta.style.height = `${finalHeight}px`;
  };

  // Ajusta altura sempre que o valor mudar
  useEffect(() => {
    adjustHeight();
  }, [value, fontSize, fontWeight, fontFamily, lineHeight, maxRows]);

  // foco automático posicionando cursor no fim
  useEffect(() => {
    if (autoFocus && textareaRef.current) {
      const ta = textareaRef.current;
      ta.focus();
      const len = ta.value.length;
      try {
        ta.setSelectionRange(len, len);
      } catch (err) {
        console.warn(err);
      }
    }
  }, [autoFocus]);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onValueChange(e.target.value);
    requestAnimationFrame(adjustHeight);
  };

  const inlineStyles: React.CSSProperties = {
    fontSize: typeof fontSize === "number" ? `${fontSize}px` : fontSize,
    fontWeight,
    fontFamily,
    color
  };

  return (
    <textarea
      ref={textareaRef}
      value={value}
      onChange={handleChange}
      onBlur={onBlur}
      onKeyDown={onKeyDown}
      placeholder={placeholder}
      className={clsx(styles.autoExpandTextarea, className)}
      style={inlineStyles}
      rows={Math.max(1, minRows)}
      disabled={disabled}
      readOnly={readOnly}
      {...rest}
    />
  );
};

export default AutoExpandTextarea;