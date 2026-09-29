import React from "react";
import SectionGrid from "@/shared/components/composition/grid/SectionGrid";
import SectionGridItem from "@/shared/components/composition/grid/SectionGridItem";
import { TbClock } from "react-icons/tb";
import {
  LuArrowRight,
  LuCalendarDays,
  LuRepeat,
  LuMapPin,
  LuVideo,
  LuInfo,
} from "react-icons/lu";

import styles from "./PeriodSection.module.scss";
import type { PeriodSectionProps } from "./types";
import type { EventPeriodSlot } from "@/shared/types/features/period/period.types";
import {
  formatDateCompactLabel,
  formatDateCustom,
  formatDay,
  formatMonthShort,
  formatWeekDayFromISOString,
  formatYear,
} from "@/shared/utils/date/formatDate";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard/PageSectionCard";
import PeriodSummary from "./components/PeriodSummary";

const WEEKDAYS_SHORT = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

const RECURRENCE_LABEL: Record<EventPeriodSlot["recurrence"], string> = {
  single: "Único",
  daily: "Diário",
  weekly: "Semanal",
};

// Badge estilo ingresso (mes/dia), usado nos cards de inicio e termino
const DateBadge = ({ iso }: { iso: string }) => (
  <div className={styles.dateBadge}>
    <span className={styles.dateBadgeMonth}>{formatMonthShort(iso)}</span>
    <span className={styles.dateBadgeDay}>{formatDay(iso)}</span>
  </div>
);

// Contexto de recorrencia de cada slot: data unica, dias da semana e range de vigencia
const SlotRecurrenceInfo = ({ slot }: { slot: EventPeriodSlot }) => {
  if (slot.recurrence === "single") {
    return (
      <span className={styles.slotDateInline}>
        <LuCalendarDays size={14} />
        {formatWeekDayFromISOString(slot.date)},{" "}
        {formatDateCustom(slot.date, "dd 'de' MMMM")}
      </span>
    );
  }

  const hasWeekdays = !!slot.weekdays?.length;
  const hasRange = !!(slot.effectiveStartDate || slot.effectiveEndDate);

  return (
    <div className={styles.slotRecurrenceDetail}>
      <span className={styles.slotDateInline}>
        <LuRepeat size={14} />
        {slot.recurrence === "weekly" ? "Toda semana" : "Todos os dias"}
      </span>

      {hasWeekdays && (
        <div className={styles.weekdayChipsRow}>
          {WEEKDAYS_SHORT.map((label, idx) => (
            <span
              key={label}
              className={`${styles.weekdayChip} ${
                slot.weekdays?.includes(idx) ? styles.weekdayChipActive : ""
              }`}
            >
              {label}
            </span>
          ))}
        </div>
      )}

      {hasRange && (
        <span className={styles.effectiveRange}>
          {slot.effectiveStartDate
            ? formatDateCompactLabel(slot.effectiveStartDate)
            : "início do evento"}
          {" – "}
          {slot.effectiveEndDate
            ? formatDateCompactLabel(slot.effectiveEndDate)
            : "fim do evento"}
        </span>
      )}
    </div>
  );
};

const PeriodSection: React.FC<PeriodSectionProps> = ({ period }) => {
  if (!period) return null;

  return (
    <SectionGrid columns="1fr" gap="lg" className={styles.sectionsGrid}>
      <SectionGridItem>
        <PageSectionCard
          title="Período do Evento"
          description="Datas de início e término do evento, com a duração total."
          icon={LuCalendarDays}
          iconSize={20}
          hasDivider={false}
          className={styles.groupWrapper}
        >
          <div className={styles.content}>
            {period.startDate ? (
              <>
                <div className={styles.periodGrid}>
                  <article className={styles.periodCard}>
                    <DateBadge iso={period.startDate} />
                    <div className={styles.cardContent}>
                      <span className={styles.cardLabel}>Início</span>
                      <div className={styles.cardWeekday}>
                        {formatWeekDayFromISOString(period.startDate)}
                      </div>
                      <div className={styles.cardYear}>
                        {formatYear(period.startDate)}
                      </div>
                    </div>
                  </article>

                  {period.endDate && (
                    <>
                      <LuArrowRight
                        className={styles.periodArrow}
                        size={18}
                        aria-hidden="true"
                      />
                      <article className={styles.periodCard}>
                        <DateBadge iso={period.endDate} />
                        <div className={styles.cardContent}>
                          <span className={styles.cardLabel}>Término</span>
                          <div className={styles.cardWeekday}>
                            {formatWeekDayFromISOString(period.endDate)}
                          </div>
                          <div className={styles.cardYear}>
                            {formatYear(period.endDate)}
                          </div>
                        </div>
                      </article>
                    </>
                  )}
                </div>

                <PeriodSummary
                  startDate={period.startDate}
                  endDate={period.endDate}
                  slotsCount={period.slots?.length ?? 0}
                />
              </>
            ) : (
              <div className={styles.emptyState}>Período ainda não definido</div>
            )}
          </div>
        </PageSectionCard>
      </SectionGridItem>

      <SectionGridItem>
        <PageSectionCard
          title="Horários Programados"
          description="Confira os dias e horários das apresentações e atividades do evento."
          icon={TbClock}
          iconSize={20}
          hasDivider={false}
          className={styles.groupWrapper}
        >
          <div className={styles.content}>
            {period.slots && period.slots.length > 0 ? (
              <div className={styles.slotsList}>
                {period.slots.map((slot) => (
                  <article key={slot.id} className={styles.slotCard}>
                    <div className={styles.slotCardHeader}>
                      <span className={styles.slotTime}>
                        {slot.startTime} – {slot.endTime}
                      </span>
                      <span
                        className={`${styles.recurrenceBadge} ${
                          slot.recurrence === "weekly"
                            ? styles["recurrenceBadge--weekly"]
                            : ""
                        }`}
                      >
                        {RECURRENCE_LABEL[slot.recurrence]}
                      </span>
                    </div>

                    {slot.meta?.title && (
                      <h4 className={styles.slotTitle}>{slot.meta.title}</h4>
                    )}

                    <SlotRecurrenceInfo slot={slot} />

                    {slot.meta?.description && (
                      <p className={styles.slotDescription}>
                        {slot.meta.description}
                      </p>
                    )}

                    {(slot.meta?.location || slot.meta?.isVirtual) && (
                      <div className={styles.slotLocation}>
                        {slot.meta.isVirtual ? (
                          <LuVideo size={13} />
                        ) : (
                          <LuMapPin size={13} />
                        )}
                        <span>
                          {slot.meta.isVirtual
                            ? slot.meta.location
                              ? `Online · ${slot.meta.location}`
                              : "Sessão online"
                            : slot.meta.location}
                        </span>
                      </div>
                    )}

                    {!!slot.excludedDates?.length && (
                      <div className={styles.slotException}>
                        <LuInfo size={12} />
                        <span>
                          {slot.excludedDates.length}{" "}
                          {slot.excludedDates.length === 1
                            ? "exceção aplicada"
                            : "exceções aplicadas"}
                        </span>
                      </div>
                    )}
                  </article>
                ))}
              </div>
            ) : (
              <div className={styles.emptyState}>
                Nenhum horário programado ainda
              </div>
            )}
          </div>
        </PageSectionCard>
      </SectionGridItem>
    </SectionGrid>
  );
};

export default PeriodSection;
