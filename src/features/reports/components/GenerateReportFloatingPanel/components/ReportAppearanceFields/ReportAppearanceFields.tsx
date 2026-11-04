import React from "react";
import clsx from "clsx";
import { LuRotateCcw } from "react-icons/lu";
import styles from "./ReportAppearanceFields.module.scss";
import Button from "@/shared/components/controls/toggle/button/Button";
import HintMessage from "@/shared/components/feedback/message/HintMessage";
import ReportLogoField from "@/features/reports/components/ReportLogoField/ReportLogoField";
import { appearancePatchFromLogoValue, logoValueFromAppearance } from "@/features/reports/helpers/reportLogo.helpers";
import ExportThemeSelector from "@/features/export/components/ExportThemeSelector";
import {
  PREVIEW_SHEET_TABLE_COLUMNS,
  PREVIEW_SHEET_TABLE_ROWS,
} from "../../constants/reportPreview.constants";
import { DEFAULT_REPORT_PRIMARY_COLOR } from "../../constants/generateReportPanel.constants";
import type {
  EventReportAppearance,
  ReportAppearance,
  ReportFormatType,
} from "@/features/reports/types/report.types";

interface ReportAppearanceFieldsProps {
  format: ReportFormatType;
  // Default do evento (EventSettings.reports.appearance) — sem override.
  eventAppearance?: EventReportAppearance;
  // Só o que o usuário sobrescreveu neste relatório.
  override: ReportAppearance;
  resolved: ReportAppearance;
  hasOverride: boolean;
  onChange: (patch: ReportAppearance) => void;
  onReset: () => void;
}

// Passo 5 — tema mínimo (RDN §7): cor principal + logo, herdando do evento e
// sobrescrevendo só o que o usuário mexer. CSV é dado bruto: não se aplica.
const ReportAppearanceFields: React.FC<ReportAppearanceFieldsProps> = ({
  format,
  eventAppearance,
  override,
  resolved,
  hasOverride,
  onChange,
  onReset,
}) => {
  const isCsv = format === "csv";
  const color = resolved.primaryColor || DEFAULT_REPORT_PRIMARY_COLOR;

  const colorName = override.primaryColor
    ? "Personalizada"
    : eventAppearance?.primaryColor
      ? "Padrão do evento"
      : "Vermelho (padrão)";

  const isXlsx = format === "xlsx";

  return (
    <div className={clsx(styles.wrapper, isCsv && styles.disabled)}>
      {isCsv && (
        <HintMessage variant="neutral">
          CSV é uma tabela simples, sem cor nem logo. Usa ponto e vírgula e
          UTF-8 para abrir direto no Excel.
        </HintMessage>
      )}

      <div className={styles.grid}>
        <div className={styles.cell}>
          <span className={styles.caption}>Cor principal</span>
          <div className={styles.control}>
            <label className={styles.swatch} style={{ backgroundColor: color }}>
              <input
                type="color"
                className={styles.colorInput}
                value={color}
                disabled={isCsv}
                aria-label="Escolher cor principal do relatório"
                onChange={(e) => onChange({ primaryColor: e.target.value })}
              />
            </label>
            <span className={styles.controlText}>
              <span className={styles.controlName}>{colorName}</span>
              <span className={styles.controlValue}>{color.toUpperCase()}</span>
            </span>
          </div>
        </div>
      </div>

      {!isCsv && !isXlsx && (
        <div className={styles.cell}>
          <span className={styles.caption}>Logo do relatório</span>
          <ReportLogoField
            value={logoValueFromAppearance(override)}
            onChange={(logo) => onChange(appearancePatchFromLogoValue(logo, undefined))}
            inheritLabel={eventAppearance?.showLogo === false ? "Sem logo (padrão do evento)" : eventAppearance?.logoImageId ? "Logo do evento" : "Logo da Santa Avalia"}
            inheritUrl={eventAppearance?.logoUrl}
            inheritIsNone={eventAppearance?.showLogo === false}
          />
        </div>
      )}

      {isXlsx && (
        <section className={styles.tableTheme}>
          <div className={styles.tableThemeHead}>
            <span className={styles.caption}>Tema da tabela</span>
            <span className={styles.fieldHint}>
              Mesmo tema visual da exportação de listas. Sem tema, a tabela usa
              a cor principal.
            </span>
          </div>
          <ExportThemeSelector
            value={override.tableTheme ?? null}
            onChange={(theme) => onChange({ tableTheme: theme ?? undefined })}
            defaultOption={{ label: "Cor principal", color }}
            sample={{
              columns: PREVIEW_SHEET_TABLE_COLUMNS,
              rows: PREVIEW_SHEET_TABLE_ROWS,
            }}
          />
        </section>
      )}

      {hasOverride && !isCsv && (
        <div className={styles.resetRow}>
          <Button
            scheme="neutral"
            variant="ghost"
            size="xs"
            leftIcon={LuRotateCcw}
            onClick={onReset}
          >
            Restaurar padrão do evento
          </Button>
        </div>
      )}
    </div>
  );
};

export default ReportAppearanceFields;
