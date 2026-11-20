import React from "react";
import clsx from "clsx";
import { LuCheck } from "react-icons/lu";
import styles from "./ReportTypeSelector.module.scss";
import { TYPE_CONFIG } from "@/features/reports/constants/reportTypeConfig";
import {
  REPORT_TYPE_DESCRIPTIONS,
  REPORT_TYPE_FILLED_ICON,
} from "@/features/reports/constants/reportTypeVisuals";
import type { ReportType } from "@/features/reports/types/report.types";

interface ReportTypeSelectorProps {
  // `undefined` = ainda não escolhido (página `/criar`, onde os passos começam em aberto).
  value?: ReportType;
  onChange: (type: ReportType) => void;
  // Tipos que a origem oferece (catálogo do contexto), na ordem de exibição.
  types: ReportType[];
  // Subconjunto que dá pra escolher — o modo restrito do avaliador (RDN §5.1) só
  // libera `evaluation`; os demais aparecem, mas travados. Ausente = todos.
  allowedTypes?: ReportType[];
}

const ReportTypeSelector: React.FC<ReportTypeSelectorProps> = ({
  value,
  onChange,
  types,
  allowedTypes,
}) => (
  <div className={styles.grid} role="radiogroup" aria-label="Tipo de relatório">
    {types.map((type) => {
      const cfg = TYPE_CONFIG[type];
      const Icon = REPORT_TYPE_FILLED_ICON[type];
      const selected = value === type;
      const locked = !!allowedTypes && !allowedTypes.includes(type);

      return (
        <button
          key={type}
          type="button"
          role="radio"
          aria-checked={selected}
          disabled={locked}
          className={clsx(styles.card, selected && styles.selected)}
          style={{ "--accent": cfg.accent } as React.CSSProperties}
          onClick={() => onChange(type)}
        >
          {selected && (
            <span className={styles.check} aria-hidden="true">
              <LuCheck size={12} strokeWidth={3} />
            </span>
          )}

          <span className={styles.iconWrap}>
            <Icon size={20} color="#fff" />
          </span>

          <span className={styles.label}>{cfg.label}</span>
          <span className={styles.description}>{REPORT_TYPE_DESCRIPTIONS[type]}</span>
        </button>
      );
    })}
  </div>
);

export default ReportTypeSelector;
