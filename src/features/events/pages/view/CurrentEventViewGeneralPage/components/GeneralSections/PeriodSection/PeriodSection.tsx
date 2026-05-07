import React from "react";
import ContentGroup from "@/shared/components/composition/group/ContentGroup";
import styles from "./PeriodSection.module.scss";
import type { PeriodSectionProps } from "./types";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import { FaCalendarCheck, FaCalendarDay } from "react-icons/fa6";
import { RiCalendarEventFill } from "react-icons/ri";
import { TbClock } from "react-icons/tb";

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
    <ContentSection>
      <ContentGroup
        title="Período do Evento"
        groupIcon={<RiCalendarEventFill color="currentColor" />}
        groupIconSize={20}
        hasDivider={true}
        className={styles.groupWrapper}
      >
        <div className={styles.periodGrid}>
          <article className={styles.periodCard} aria-hidden={false}>
            <div className={styles.cardIcon}>
              <FaCalendarDay size={18} color="white" />
            </div>
            <div className={styles.cardContent}>
              <label className={styles.cardLabel}>Data de Início</label>
              <div className={styles.cardValue}>
                {formatDateLong(period.startDate) || "Ainda não definida"}
              </div>
            </div>
          </article>

          {period.endDate && (
            <article className={styles.periodCard}>
              <div className={styles.cardIcon}>
                <FaCalendarCheck size={18} color="white" />
              </div>
              <div className={styles.cardContent}>
                <label className={styles.cardLabel}>Data de Término</label>
                <div className={styles.cardValue}>
                  {formatDateLong(period.endDate)}
                </div>
              </div>
            </article>
          )}
        </div>
      </ContentGroup>
      <div className={styles.rowDivider}>
        <div className={styles.customDivider} />
      </div>
      <ContentGroup
        title="Horários Programados"
        groupIcon={<TbClock color="currentColor" />}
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

                {slot.meta?.title && (
                  <div className={styles.slotTitle}>{slot.meta.title}</div>
                )}

                {slot.recurrence === "single" && slot.date && (
                  <div className={styles.slotDate}>
                    {new Date(slot.date).toLocaleDateString("pt-BR")}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </ContentGroup>
    </ContentSection>
  );
};

export default PeriodSection;
