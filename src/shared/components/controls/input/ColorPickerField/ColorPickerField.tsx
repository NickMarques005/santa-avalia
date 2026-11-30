import React, { useRef, useState } from "react";
import clsx from "clsx";
import { LuCheck, LuChevronDown, LuPipette, LuRotateCcw } from "react-icons/lu";
import BasePopover from "@/shared/components/overlay/popover/BasePopover";
import styles from "./ColorPickerField.module.scss";

const DEFAULT_PRESETS = [
  "#E22828", "#B91C1C", "#EA580C", "#D97706", "#65A30D", "#16A34A",
  "#0D9488", "#0284C7", "#2563EB", "#4F46E5", "#7C3AED", "#DB2777",
  "#9F1239", "#78350F", "#14532D", "#1E3A8A", "#334155", "#111827",
];

const HEX_PATTERN = /^#?([0-9a-f]{6})$/i;

interface ColorPickerFieldProps {
  value: string;
  onChange: (hex: string) => void;
  // Mostra "Usar padrão" no popover; chamado no lugar de onChange.
  onReset?: () => void;
  // Texto acima do hex no gatilho (ex.: "Padrão do evento").
  caption?: string;
  presets?: string[];
  disabled?: boolean;
  ariaLabel?: string;
}

// Gatilho com a cor atual + popover com paleta, campo hex e o seletor do sistema para qualquer outra cor.
const ColorPickerField: React.FC<ColorPickerFieldProps> = ({
  value,
  onChange,
  onReset,
  caption,
  presets = DEFAULT_PRESETS,
  disabled,
  ariaLabel = "Escolher cor",
}) => {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const current = value.toUpperCase();
  const [draft, setDraft] = useState(current.slice(1));

  // O valor mudou por fora (paleta, seletor nativo, "Usar padrão").
  const [seen, setSeen] = useState(current);
  if (seen !== current) {
    setSeen(current);
    setDraft(current.slice(1));
  }

  const handleDraft = (text: string) => {
    const clean = text.replace(/[^0-9a-f]/gi, "").slice(0, 6);
    setDraft(clean);
    const match = HEX_PATTERN.exec(clean);
    if (match) onChange(`#${match[1].toUpperCase()}`);
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className={clsx(styles.trigger, open && styles.triggerOpen)}
        disabled={disabled}
        aria-label={ariaLabel}
        aria-expanded={open}
        aria-haspopup="dialog"
        onClick={() => setOpen((prev) => !prev)}
      >
        <span className={styles.triggerSwatch} style={{ backgroundColor: current }} />
        <span className={styles.triggerText}>
          {caption && <span className={styles.caption}>{caption}</span>}
          <span className={styles.hex}>{current}</span>
        </span>
        <LuChevronDown size={16} className={styles.chevron} />
      </button>

      <BasePopover isOpen={open} onClose={() => setOpen(false)} triggerRef={triggerRef} placement="bottom-start">
        <div className={styles.panel} role="dialog" aria-label={ariaLabel}>
          <div className={styles.preview} style={{ backgroundColor: current }} />

          <div className={styles.presets} role="listbox" aria-label="Cores sugeridas">
            {presets.map((preset) => {
              const selected = preset.toUpperCase() === current;
              return (
                <button
                  key={preset}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  aria-label={preset}
                  title={preset}
                  className={clsx(styles.preset, selected && styles.presetSelected)}
                  style={{ backgroundColor: preset }}
                  onClick={() => onChange(preset.toUpperCase())}
                >
                  {selected && <LuCheck size={14} />}
                </button>
              );
            })}
          </div>

          <div className={styles.inputs}>
            <label className={styles.hexField}>
              <span className={styles.hexPrefix}>#</span>
              <input
                value={draft}
                onChange={(event) => handleDraft(event.target.value)}
                onBlur={() => setDraft(current.slice(1))}
                maxLength={7}
                spellCheck={false}
                aria-label="Código hexadecimal"
              />
            </label>
            <label className={styles.native} title="Mais cores">
              <LuPipette size={16} />
              <input
                type="color"
                value={current.toLowerCase()}
                onChange={(event) => onChange(event.target.value.toUpperCase())}
                aria-label="Mais cores"
              />
            </label>
          </div>

          {onReset && (
            <button type="button" className={styles.reset} onClick={onReset}>
              <LuRotateCcw size={14} />
              Usar padrão
            </button>
          )}
        </div>
      </BasePopover>
    </>
  );
};

export default ColorPickerField;
