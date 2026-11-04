import React from "react";
import clsx from "clsx";
import { XLSX_THEME_LIST } from "@/shared/lib/export/themes/xlsxThemes";
import type { XlsxThemeId } from "@/shared/lib/export/types";
import ExportTablePreview from "../ExportTablePreview";
import { resolveTablePalette } from "../../helpers/resolveTablePalette";
import styles from "./ExportThemeSelector.module.scss";

const USERS_SAMPLE = {
  columns: ["Nome", "E-mail", "Cargo", "Status"],
  rows: [
    ["Usuário 1", "usuario001@email.com", "Avaliador", "Ativo"],
    ["Usuário 2", "usuario002@email.com", "Admin", "Ativo"],
  ],
};

// Opção "sem tema" (valor `null`): nos relatórios é a cor do evento/relatório; na exportação de listas não existe.
export interface ExportThemeDefaultOption {
  label: string;
  /** Cor (#rrggbb) do cabeçalho quando nenhum tema está escolhido. */
  color: string;
}

interface ExportThemeSelectorProps {
  value: XlsxThemeId | null;
  onChange: (theme: XlsxThemeId | null) => void;
  disabled?: boolean;
  defaultOption?: ExportThemeDefaultOption;
  /** Prévia opcional (some com `false`); `sample` troca o conteúdo de exemplo. */
  showPreview?: boolean;
  sample?: { columns: string[]; rows: string[][] };
}

const ExportThemeSelector: React.FC<ExportThemeSelectorProps> = ({
  value,
  onChange,
  disabled = false,
  defaultOption,
  showPreview = true,
  sample = USERS_SAMPLE,
}) => {
  const palette = resolveTablePalette(value, defaultOption?.color);

  const renderOption = (id: XlsxThemeId | null, label: string, color: string) => (
    <button
      key={id ?? "default"}
      type="button"
      style={{ "--theme-pill-color": color } as React.CSSProperties}
      className={clsx(styles.themeOption, value === id && styles.themeOptionActive)}
      onClick={() => onChange(id)}
      disabled={disabled}
      aria-pressed={value === id}
    >
      <span className={styles.themePreview} style={{ background: color }} aria-hidden />
      <span className={styles.themeLabel}>{label}</span>
    </button>
  );

  return (
    <div className={styles.selector}>
      <div className={styles.themeGrid}>
        {defaultOption && renderOption(null, defaultOption.label, defaultOption.color)}
        {XLSX_THEME_LIST.map((theme) => renderOption(theme.id, theme.label, theme.previewColor))}
      </div>
      {showPreview && <ExportTablePreview columns={sample.columns} rows={sample.rows} palette={palette} />}
    </div>
  );
};

export default ExportThemeSelector;
