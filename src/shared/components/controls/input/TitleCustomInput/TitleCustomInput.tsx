import React, { FC } from "react";
import clsx from "clsx";
import AutoSizeInput from "@/shared/components/controls/input/AutoSizeInput";
import styles from "./TitleCustomInput.module.scss";
import { TitleCustomInputProps } from "./types";

function formatCssWidth(v: number | string | undefined, fallbackPx: number): string {
  if (v === undefined || v === null) return `${fallbackPx}px`;
  if (typeof v === "number") return `${v}px`;

  const trimmed = v.trim();

  if (/^\d+(\.\d+)?$/.test(trimmed)) return `${trimmed}px`;

  return trimmed;
}

const TitleCustomInput: FC<TitleCustomInputProps & React.InputHTMLAttributes<HTMLInputElement>> = ({
  value,
  onChange,
  onBlur,
  onKeyDown,
  placeholder = "Nome do formulário",
  minWidth = 200,
  maxWidth = 500,
  accentColor = "#ff5672",
  className,
  inputClassName,
  containerStyle,
}) => {
  const cssVars = {
    ["--accent-color"]: accentColor,
    ["--min-width"]: formatCssWidth(minWidth, 200),
    ["--max-width"]: formatCssWidth(maxWidth, 500),
    ...containerStyle,
  } as React.CSSProperties;

  return (
    <div className={clsx(styles.titleInputWrapper, className)} style={cssVars}>
      <AutoSizeInput
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={clsx(styles.customInput, inputClassName)}
        minWidth={minWidth}
        maxWidth={maxWidth}
        onBlur={onBlur}
        // Campo único: Enter confirma saindo do foco (quem usa salva no onBlur).
        onKeyDown={(e) => {
          onKeyDown?.(e);
          if (e.defaultPrevented || e.key !== "Enter" || e.nativeEvent.isComposing) return;
          e.preventDefault();
          e.currentTarget.blur();
        }}
      />
    </div>
  );
};

export default TitleCustomInput;