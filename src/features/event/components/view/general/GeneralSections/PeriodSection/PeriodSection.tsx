import React from "react";
import FormGroup from "@/shared/components/form/FormGroup";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import styles from "./PeriodSection.module.scss";
import type { PeriodSectionProps } from "./types";
import FormSection from "@/shared/components/form/FormSection";

const formatDateLong = (iso?: string | null) =>
  iso
    ? new Date(iso).toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    })
    : "";

const PeriodSection: React.FC<PeriodSectionProps> = ({ period }) => {
  if (!period) return null;

  return (
    <FormSection>
      <FormGroup
        title="Período do Evento"
        groupIcon="RiCalendarEventFill"
        groupIconSize={20}
        hasDivider={true}
        className={styles.groupWrapper}
      >

        <div className={styles.periodGrid}>
          <article className={styles.periodCard} aria-hidden={false}>
            <div className={styles.cardIcon}>
              <BaseIcon name="FaCalendarDay" size={18} color="white" />
            </div>
            <div className={styles.cardContent}>
              <label className={styles.cardLabel}>Data de Início</label>
              <div className={styles.cardValue}>{formatDateLong(period.startDate) || "Ainda não definida"}</div>
            </div>
          </article>

          {period.endDate && (
            <article className={styles.periodCard}>
              <div className={styles.cardIcon}>
                <BaseIcon name="FaCalendarCheck" size={18} color="white" />
              </div>
              <div className={styles.cardContent}>
                <label className={styles.cardLabel}>Data de Término</label>
                <div className={styles.cardValue}>{formatDateLong(period.endDate)}</div>
              </div>
            </article>
          )}
        </div>
      </FormGroup>
      <div className={styles.rowDivider}>
        <div className={styles.customDivider} />
      </div>
      <FormGroup
        title="Horários Programados"
        groupIcon="TbClock"
        groupIconSize={20}
        hasDivider={true}
        className={styles.groupWrapper}
      >
        {period.slots && period.slots.length > 0 && (
          <div className={styles.slotsList}>
            {period.slots.map((slot) => (
              <div key={slot.id} className={styles.slotCard}>
                <div className={styles.slotHeader}>
                  <span className={styles.slotTime}>
                    {slot.startTime} — {slot.endTime}
                  </span>
                  <span className={styles.slotType}>
                    {slot.recurrence === "single"
                      ? "Único"
                      : slot.recurrence === "daily"
                        ? "Diário"
                        : "Semanal"}
                  </span>
                </div>

                {slot.meta?.title && <div className={styles.slotTitle}>{slot.meta.title}</div>}

                {slot.recurrence === "single" && slot.date && (
                  <div className={styles.slotDate}>
                    {new Date(slot.date).toLocaleDateString("pt-BR")}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </FormGroup>
    </FormSection>
  );
};

export default PeriodSection;