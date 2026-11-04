import React from "react";
import {
  LuBookmark,
  LuFileType,
  LuLayers,
  LuPalette,
  LuSplit,
} from "react-icons/lu";
import { TYPE_CONFIG } from "@/features/reports/constants/reportTypeConfig";
import { REPORT_TYPE_ILLUSTRATION } from "@/features/reports/constants/reportTypeVisuals";
import type { ReportPreset } from "@/features/reports/types/reportPreset.types";
import styles from "./CreateReportTemplateBanner.module.scss";

interface CreateReportTemplateBannerProps {
  preset: ReportPreset;
}

const FORMAT_LABEL: Record<ReportPreset["format"], string> = {
  pdf: "PDF",
  docx: "Word",
  xlsx: "Excel",
  csv: "CSV",
} as const;

const CreateReportTemplateBanner: React.FC<CreateReportTemplateBannerProps> = ({
  preset,
}) => {
  const config = TYPE_CONFIG[preset.type];
  const Icon = preset.icon ?? config.icon;
  const illustration = REPORT_TYPE_ILLUSTRATION[preset.type];

  const chips = [
    { icon: LuFileType, label: FORMAT_LABEL[preset.format] },
    {
      icon: LuLayers,
      label: preset.blocks ? `${preset.blocks.length} peças` : "Todas as peças",
    },
    preset.groupBy === "discipline" && {
      icon: LuSplit,
      label: "Por disciplina",
    },
    preset.appearance && { icon: LuPalette, label: "Aparência própria" },
  ].filter(Boolean) as { icon: React.ElementType; label: string }[];

  return (
    <section
      className={styles.banner}
      aria-label={`Modelo em uso: ${preset.title}`}
      style={
        {
          "--accent": config.accent,
          "--accent-light": config.accentLight,
          "--accent-rgb": config.accentRgb,
        } as React.CSSProperties
      }
    >
      <span className={styles.iconWrap}>
        <Icon size={22} />
      </span>

      <div className={styles.info}>
        <span className={styles.eyebrow}>
          <LuBookmark size={12} />{" "}
          {preset.templateId ? "Seu modelo" : "Modelo pronto"} · {config.label}
        </span>
        <h2 className={styles.title} title={preset.title}>
          {preset.title}
        </h2>
        {preset.description && (
          <p className={styles.description}>{preset.description}</p>
        )}
        <ul className={styles.chips}>
          {chips.map(({ icon: ChipIcon, label }) => (
            <li key={label} className={styles.chip}>
              <ChipIcon size={12} /> {label}
            </li>
          ))}
        </ul>
      </div>

      {illustration && (
        <img
          src={illustration}
          alt=""
          aria-hidden="true"
          className={styles.illustration}
        />
      )}
    </section>
  );
};

export default CreateReportTemplateBanner;
