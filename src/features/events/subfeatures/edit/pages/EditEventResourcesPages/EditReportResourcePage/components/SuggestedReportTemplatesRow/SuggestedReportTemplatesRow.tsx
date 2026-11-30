import React from "react";
import { LuArrowRight } from "react-icons/lu";
import GenericHorizontalCardSlider from "@/features/events/subfeatures/edit/pages/EditEventResourcesPages/components/GenericHorizontalCardSlider";
import { TYPE_CONFIG } from "@/features/reports/constants/reportTypeConfig";
import { ReportTemplatePickerButton } from "@/features/reports/components/ReportTemplatePicker";
import { useReportTemplatePresets } from "@/features/reports/hooks/useReportTemplatePresets";
import type { ReportPreset } from "@/features/reports/types/reportPreset.types";
import { REPORT_FORMAT_CONFIG } from "../../constants/reportFormat.config";
import styles from "./SuggestedReportTemplatesRow.module.scss";

interface SuggestedReportTemplatesRowProps {
  onSelect: (preset: ReportPreset) => void;
}

// Atalhos para o painel de geração com tipo, formato e peças já escolhidos: seus templates mais usados
// primeiro, depois os modelos prontos do app.
const SuggestedReportTemplatesRow: React.FC<SuggestedReportTemplatesRowProps> = ({ onSelect }) => {
  const { presets } = useReportTemplatePresets("event");

  if (presets.length === 0) return null;

  return (
    <div className={styles.wrap}>
      <div className={styles.header}>
        <div className={styles.headerText}>
          <h3 className={styles.title}>Modelos de relatório</h3>
          <p className={styles.subtitle}>Comece de um template e ajuste as peças antes de gerar.</p>
        </div>
        <ReportTemplatePickerButton context="event" onSelect={onSelect} />
      </div>

      <GenericHorizontalCardSlider
        items={presets}
        getKey={(preset) => preset.id}
        itemMinWidth={280}
        gap={16}
        renderItem={(preset) => {
          const typeConfig = TYPE_CONFIG[preset.type];
          const Icon = preset.icon ?? typeConfig.icon;
          return (
            <button
              type="button"
              className={styles.card}
              style={{ "--accent": typeConfig.accent, "--accent-light": typeConfig.accentLight } as React.CSSProperties}
              onClick={() => onSelect(preset)}
            >
              <span className={styles.iconTile}>
                <Icon size={22} />
              </span>
              <span className={styles.cardBody}>
                <span className={styles.cardTitle}>{preset.title}</span>
                {preset.description && <span className={styles.cardDescription}>{preset.description}</span>}
                <span className={styles.chips}>
                  {preset.templateId && <span className={styles.chip}>Seu template</span>}
                  <span className={styles.chip}>{typeConfig.label}</span>
                  <span className={styles.chip}>{REPORT_FORMAT_CONFIG[preset.format].label}</span>
                </span>
              </span>
              <LuArrowRight size={16} className={styles.arrow} aria-hidden="true" />
            </button>
          );
        }}
      />
    </div>
  );
};

export default SuggestedReportTemplatesRow;
