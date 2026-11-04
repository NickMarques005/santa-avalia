import React from "react";
import clsx from "clsx";
import styles from "./ReportFormatSelector.module.scss";
import {
  REPORT_FORMAT_DESCRIPTIONS,
  REPORT_FORMAT_OPTIONS,
} from "../../constants/generateReportPanel.constants";
import type { ReportFormatType } from "@/features/reports/types/report.types";

interface ReportFormatSelectorProps {
  // `undefined` = ainda não escolhido (página `/criar`).
  value?: ReportFormatType;
  onChange: (format: ReportFormatType) => void;
}

const ReportFormatSelector: React.FC<ReportFormatSelectorProps> = ({ value, onChange }) => (
  <div className={styles.wrapper}>
    <div className={styles.group} role="radiogroup" aria-label="Formato de exportação">
      {REPORT_FORMAT_OPTIONS.map(({ value: format, label, icon: Icon, iconColor }) => {
        const selected = value === format;
        return (
          <button
            key={format}
            type="button"
            role="radio"
            aria-checked={selected}
            className={clsx(styles.option, selected && styles.selected)}
            onClick={() => onChange(format)}
          >
            <Icon size={17} color={selected ? "#fff" : iconColor} aria-hidden="true" />
            {label}
          </button>
        );
      })}
    </div>
    {value && <p className={styles.hint}>{REPORT_FORMAT_DESCRIPTIONS[value]}</p>}
  </div>
);

export default ReportFormatSelector;
