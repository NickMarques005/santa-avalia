import React from "react";
import ContentGroup from "@/shared/components/composition/group/ContentGroup";
import styles from "./EditPeriodSection.module.scss";
import { EditPeriodSectionProps } from "./types";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import { FaCalendarCheck, FaCalendarDay, FaRegClock } from "react-icons/fa6";
import { MdDateRange } from "react-icons/md";
import { RiCalendarEventFill } from "react-icons/ri";
import { TbClock } from "react-icons/tb";

const formatDateShort = (iso?: string | null) =>
  iso
    ? new Date(iso).toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "";

const EditPeriodSection: React.FC<EditPeriodSectionProps> = ({ period }) => {
  if (!period) return null;
  const onlyOneDay =
    period.startDate && period.endDate && period.startDate === period.endDate;
  const hasSlots = period.slots && period.slots.length > 0;
  return (
    <div className={styles.sectionWrapper}>
      <ContentSection
        title="Período do Evento"
        groupIcon={RiCalendarEventFill}
        groupIconSize={20}
        hasDivider={false}
      >
        <div className={styles.dateCardsGrid}>
          <div className={styles.dateCard}>
            <div className={styles.dateIconContainer}>
              <FaCalendarDay size={22} color="currentColor" />
            </div>
            <div className={styles.dateInfo}>
              <span className={styles.dateLabel}>Data de Início</span>
              <span className={styles.dateValue}>
                {formatDateShort(period.startDate) || "Não definida"}
              </span>
            </div>
          </div>

          {period.endDate && !onlyOneDay && (
            <div className={styles.dateCard}>
              <div className={styles.dateIconContainer}>
                <FaCalendarCheck size={22} color="currentColor" />
              </div>
              <div className={styles.dateInfo}>
                <span className={styles.dateLabel}>Data de Término</span>
                <span className={styles.dateValue}>
                  {formatDateShort(period.endDate)}
                </span>
              </div>
            </div>
          )}
        </div>
      </ContentSection>

      {hasSlots && (
        <>
          <div className={styles.dividerLine} />
          <ContentGroup
            title="Horários Programados"
            groupIcon={<TbClock color="currentColor" />}
            groupIconSize={20}
            hasDivider={true}
            className={styles.groupWrapper}
          >
            <div className={styles.slotsGrid}>
              {period.slots!.map((slot) => (
                <div key={slot.id} className={styles.slotCard}>
                  <div className={styles.slotTop}>
                    <div className={styles.timeRange}>
                      <div className={styles.timeIconContainer}>
                        <FaRegClock size={16} color="#333" />
                      </div>
                      <span className={styles.timeText}>
                        {slot.startTime} — {slot.endTime}
                      </span>
                    </div>
                    <span className={styles.recurrenceBadge}>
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
                      <MdDateRange size={16} color="#6b7280" />
                      <span>
                        {new Date(slot.date).toLocaleDateString("pt-BR")}
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </ContentGroup>
        </>
      )}
    </div>
  );
};

export default EditPeriodSection;
