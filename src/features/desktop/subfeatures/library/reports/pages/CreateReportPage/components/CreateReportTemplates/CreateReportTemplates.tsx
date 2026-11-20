import React from "react";
import { LuArrowUpRight } from "react-icons/lu";
import { TYPE_CONFIG } from "@/features/reports/constants/reportTypeConfig";
import { ReportTemplatePickerButton } from "@/features/reports/components/ReportTemplatePicker";
import { useReportTemplatePresets } from "@/features/reports/hooks/useReportTemplatePresets";
import type { ReportPreset } from "@/features/reports/types/reportPreset.types";
import type { ReportContext } from "@/features/reports/types/report.types";
import styles from "./CreateReportTemplates.module.scss";

interface CreateReportTemplatesProps {
  context: ReportContext;
  onApply: (preset: ReportPreset) => void;
}

const CreateReportTemplates: React.FC<CreateReportTemplatesProps> = ({ context, onApply }) => {
  const { presets } = useReportTemplatePresets(context);

  return (
    <section className={styles.section}>
      <header className={styles.header}>
        <div className={styles.headerText}>
          <h3 className={styles.title}>Comece de um modelo</h3>
          <p className={styles.subtitle}>Preenche tipo, formato e conteúdo de uma só vez. Seus templates aparecem primeiro.</p>
        </div>
        <ReportTemplatePickerButton context={context} onSelect={onApply} />
      </header>

      <div className={styles.grid}>
        {presets.map((preset) => {
          const { accent, trackColor, label, icon: TypeIcon } = TYPE_CONFIG[preset.type];
          const Icon = preset.icon ?? TypeIcon;
          return (
            <button key={preset.id} type="button" className={styles.card} onClick={() => onApply(preset)}>
              <span
                className={styles.icon}
                style={{ "--accent": accent, "--accent-bg": trackColor } as React.CSSProperties}
              >
                <Icon size={18} />
              </span>
              <LuArrowUpRight size={16} className={styles.arrow} aria-hidden="true" />
              <span className={styles.cardTitle}>{preset.title}</span>
              {preset.description && <span className={styles.cardDescription}>{preset.description}</span>}
              <span className={styles.tags}>
                {preset.templateId && <span className={styles.tag}>Seu template</span>}
                <span className={styles.tag}>{label}</span>
                <span className={styles.tag}>{preset.format.toUpperCase()}</span>
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default CreateReportTemplates;
