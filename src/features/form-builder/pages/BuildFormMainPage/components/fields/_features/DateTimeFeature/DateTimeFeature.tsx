import React from "react";
import clsx from "clsx";
import styles from "./DateTimeFeature.module.scss";
import { DateTimeFeatureProps } from "./types";
import { LuCalendarDays, LuClock, LuInfo } from "react-icons/lu";

const DateTimeFeature: React.FC<DateTimeFeatureProps> = ({
  includeYear,
  includeTime,
  onIncludeYearChange,
  onIncludeTimeChange,
  className,
}) => {
  return (
    <div className={clsx(styles.container, className)}>
      {/* Seção: Incluir Ano */}
      <div className={styles.featureBlock}>
        <div className={styles.header}>
          <LuCalendarDays
            size={18}
            color={includeYear ? "#3b82f6" : "#9ca3af"}
          />
          <span className={styles.title}>Incluir Ano</span>
        </div>

        <div className={styles.content}>
          <p className={styles.description}>
            {includeYear
              ? "O campo de data incluirá dia, mês e ano (dd/mm/aaaa)."
              : "O campo de data incluirá apenas dia e mês (dd/mm)."}
          </p>

          <label className={styles.toggleWrapper}>
            <input
              type="checkbox"
              checked={includeYear}
              onChange={(e) => onIncludeYearChange?.(e.target.checked)}
              className={styles.checkbox}
            />
            <span className={styles.toggleLabel}>
              {includeYear ? "Ano ativo" : "Ano desativado"}
            </span>
          </label>
        </div>
      </div>

      {/* Divisor */}
      <div className={styles.divider} />

      {/* Seção: Incluir Horário */}
      <div className={styles.featureBlock}>
        <div className={styles.header}>
          <LuClock size={18} color={includeTime ? "#3b82f6" : "#9ca3af"} />
          <span className={styles.title}>Incluir Horário</span>
        </div>

        <div className={styles.content}>
          <p className={styles.description}>
            {includeTime
              ? "Um campo adicional de horário será exibido junto com a data (hh:mm)."
              : "Apenas o campo de data será exibido na questão."}
          </p>

          <label className={styles.toggleWrapper}>
            <input
              type="checkbox"
              checked={includeTime}
              onChange={(e) => onIncludeTimeChange?.(e.target.checked)}
              className={styles.checkbox}
            />
            <span className={styles.toggleLabel}>
              {includeTime ? "Horário ativo" : "Horário desativado"}
            </span>
          </label>
        </div>
      </div>

      {/* Info adicional quando ambos estão ativos */}
      {includeYear && includeTime && (
        <div className={styles.infoBox}>
          <LuInfo size={16} color="#3b82f6" />
          <p className={styles.infoText}>
            A questão solicitará data completa (dd/mm/aaaa) e horário (hh:mm).
          </p>
        </div>
      )}
    </div>
  );
};
export default DateTimeFeature;
