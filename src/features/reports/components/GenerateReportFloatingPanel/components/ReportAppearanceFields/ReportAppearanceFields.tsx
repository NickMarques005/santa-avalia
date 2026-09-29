import React, { useState } from "react";
import clsx from "clsx";
import { LuRotateCcw } from "react-icons/lu";
import styles from "./ReportAppearanceFields.module.scss";
import Button from "@/shared/components/controls/toggle/button/Button";
import HintMessage from "@/shared/components/feedback/message/HintMessage";
import images from "@/shared/utils/ui/images/images";
import { DEFAULT_REPORT_PRIMARY_COLOR } from "../../constants/generateReportPanel.constants";
import type {
  ReportAppearance,
  ReportFormatType,
} from "@/features/reports/types/report.types";

interface ReportAppearanceFieldsProps {
  format: ReportFormatType;
  // Default do evento (EventSettings.reports.appearance) — sem override.
  eventAppearance?: ReportAppearance;
  // Só o que o usuário sobrescreveu neste relatório.
  override: ReportAppearance;
  resolved: ReportAppearance;
  hasOverride: boolean;
  onChange: (patch: ReportAppearance) => void;
  onReset: () => void;
}

const FALLBACK_LOGO = images.main_images.illustration.public_events_seahorse_illustration;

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
  const [isEditingLogo, setIsEditingLogo] = useState(false);
  const [failedLogoUrl, setFailedLogoUrl] = useState<string | null>(null);

  const isCsv = format === "csv";
  const color = resolved.primaryColor || DEFAULT_REPORT_PRIMARY_COLOR;
  const logoUrl = resolved.logoUrl?.trim() || FALLBACK_LOGO;
  const logoSrc = failedLogoUrl === logoUrl ? FALLBACK_LOGO : logoUrl;

  const colorName = override.primaryColor
    ? "Personalizada"
    : eventAppearance?.primaryColor
      ? "Padrão do evento"
      : "Vermelho (padrão)";
  const logoName = override.logoUrl?.trim()
    ? "Personalizado"
    : eventAppearance?.logoUrl
      ? "Logo do evento"
      : "Santa Avalia";

  const handleReset = () => {
    setIsEditingLogo(false);
    onReset();
  };

  return (
    <div className={clsx(styles.wrapper, isCsv && styles.disabled)}>
      {isCsv && (
        <HintMessage variant="neutral">
          CSV é dado bruto — cor e logo não se aplicam a este formato.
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

        <div className={styles.cell}>
          <span className={styles.caption}>Logo do relatório</span>
          <div className={styles.control}>
            <span className={styles.logoBox}>
              <img
                src={logoSrc}
                alt=""
                className={styles.logo}
                onError={() => setFailedLogoUrl(logoUrl)}
              />
            </span>
            <span className={styles.controlText}>
              <span className={styles.controlName}>{logoName}</span>
              <button
                type="button"
                className={styles.linkButton}
                disabled={isCsv}
                onClick={() => setIsEditingLogo((current) => !current)}
              >
                {isEditingLogo ? "Concluir" : "Alterar"}
              </button>
            </span>
          </div>
        </div>
      </div>

      {isEditingLogo && !isCsv && (
        <label className={styles.logoField}>
          <span className={styles.caption}>URL da imagem</span>
          <input
            type="url"
            className={styles.textInput}
            placeholder="https://..."
            value={override.logoUrl ?? ""}
            onChange={(e) => onChange({ logoUrl: e.target.value })}
          />
          <span className={styles.fieldHint}>
            Aparece no cabeçalho do PDF. Deixe em branco para usar o logo padrão.
          </span>
        </label>
      )}

      {hasOverride && !isCsv && (
        <div className={styles.resetRow}>
          <Button
            scheme="neutral"
            variant="ghost"
            size="xs"
            leftIcon={LuRotateCcw}
            onClick={handleReset}
          >
            Restaurar padrão do evento
          </Button>
        </div>
      )}
    </div>
  );
};

export default ReportAppearanceFields;
