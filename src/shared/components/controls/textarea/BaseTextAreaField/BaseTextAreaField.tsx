import React, { useRef, useEffect, useCallback } from "react";
import { BaseTextAreaFieldProps } from "./types";
import clsx from "clsx";
import styles from "./BaseTextAreaField.module.scss";

const BaseTextAreaField: React.FC<BaseTextAreaFieldProps> = ({
  id,
  className,
  style,
  height,
  maxHeight,
  minHeight,
  rows,
  resizable = false,
  fontSize = "md",
  textareaClassName,
  onChange,
  value,
  defaultValue,
  ...rest
}) => {
  const ref = useRef<HTMLTextAreaElement>(null);
  const isFullHeight = height === "100%";

  const autoResize = useCallback(() => {
    const el = ref.current;
    if (!el || resizable || isFullHeight || height) return;

    // Colapsa para calcular o scrollHeight real
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  }, [resizable, isFullHeight, height]);

  // Resize no mount (para valores pré-preenchidos)
  useEffect(() => {
    autoResize();
  }, [autoResize, value, defaultValue]);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    autoResize();
    onChange?.(e);
  };

  const computedStyle: React.CSSProperties = {
    ...(style ?? {}),
    // Altura fixa explícita
    ...(height && !isFullHeight ? { height } : {}),
    // minHeight e maxHeight aplicados diretamente no textarea
    ...(minHeight !== undefined ? { minHeight } : {}),
    ...(maxHeight !== undefined ? { maxHeight } : {}),
    // Quando auto-resize está ativo, esconde scrollbar até atingir maxHeight
    ...(!resizable && !isFullHeight && !height
      ? { overflowY: maxHeight ? "auto" : "hidden" }
      : {}),
  };

  return (
    <textarea
      ref={ref}
      id={id}
      // rows só é aplicado se não houver auto-resize ativo
      rows={!height && !isFullHeight && !resizable ? rows : undefined}
      value={value}
      defaultValue={defaultValue}
      onChange={handleChange}
      className={clsx(
        styles.textarea,
        styles[`fontSize-${fontSize}`],
        resizable && styles.resizable,
        isFullHeight && styles.fullHeight,
        className,
        textareaClassName,
      )}
      style={computedStyle}
      {...rest}
    />
  );
};

export default BaseTextAreaField;
