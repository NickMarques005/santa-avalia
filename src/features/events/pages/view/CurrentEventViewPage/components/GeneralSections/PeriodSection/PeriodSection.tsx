import React, { useMemo, useState } from "react";
import SectionGrid from "@/shared/components/composition/grid/SectionGrid";
import SectionGridItem from "@/shared/components/composition/grid/SectionGridItem";
import { TbClock } from "react-icons/tb";
import {
  LuArrowRight,
  LuCalendarDays,
  LuClock3,
  LuMapPin,
  LuVideo,
  LuInfo,
} from "react-icons/lu";

import styles from "./PeriodSection.module.scss";
import type { PeriodSectionProps } from "./types";
import type { EventPeriodSlot } from "@/shared/types/features/period/period.types";
import {
  formatDay,
  formatMonthShort,
  formatWeekDayFromISOString,
  formatYear,
} from "@/shared/utils/date/formatDate";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard/PageSectionCard";
import ArrowPager from "@/shared/components/navigation/pagination/ArrowPager";
import PeriodSummary from "./components/PeriodSummary";
import {
  buildScheduleOccurrences,
  formatDayHeader,
  formatMinutes,
  getDayTimeBounds,
  groupByDay,
  minutesBetween,
} from "./helpers/schedule-days.helpers";

const SLOTS_PER_PAGE = 4;

// O dia já está no cabeçalho do grupo; o badge só diz se a sessão se repete.
const RECURRENCE_LABEL: Partial<Record<EventPeriodSlot["recurrence"], string>> = {
  daily: "Diária",
  weekly: "Semanal",
};

// Badge estilo ingresso (mes/dia), usado nos cards de inicio e termino
const DateBadge = ({ iso }: { iso: string }) => (
  <div className={styles.dateBadge}>
    <span className={styles.dateBadgeMonth}>{formatMonthShort(iso)}</span>
    <span className={styles.dateBadgeDay}>{formatDay(iso)}</span>
  </div>
);

const PeriodDateCard = ({
  iso,
  label,
  time,
}: {
  iso: string;
  label: string;
  time?: string | null;
}) => (
  <article className={styles.periodCard}>
    <DateBadge iso={iso} />
    <div className={styles.cardContent}>
      <span className={styles.cardLabel}>{label}</span>
      <div className={styles.cardWeekday}>{formatWeekDayFromISOString(iso)}</div>
      <div className={styles.cardYear}>{formatYear(iso)}</div>
      {time && (
        <span className={styles.cardTime}>
          <LuClock3 size={12} aria-hidden="true" />
          {time}
        </span>
      )}
    </div>
  </article>
);

const PeriodSection: React.FC<PeriodSectionProps> = ({ period }) => {
  const [page, setPage] = useState(1);
  const occurrences = useMemo(
    () => (period ? buildScheduleOccurrences(period) : []),
    [period],
  );

  if (!period) return null;

  const { startDate } = period;
  // Sem endDate (ou igual ao início) o evento começa e termina no mesmo dia.
  const isSingleDay = !period.endDate || period.endDate === startDate;
  const startBounds = startDate ? getDayTimeBounds(occurrences, startDate) : null;
  const endBounds = getDayTimeBounds(occurrences, period.endDate ?? startDate ?? "");

  const totalPages = Math.max(1, Math.ceil(occurrences.length / SLOTS_PER_PAGE));
  const current = Math.min(page, totalPages);
  const first = (current - 1) * SLOTS_PER_PAGE;
  const pageDays = groupByDay(occurrences.slice(first, first + SLOTS_PER_PAGE));

  return (
    <SectionGrid columns="1fr" gap="lg" className={styles.sectionsGrid}>
      <SectionGridItem>
        <PageSectionCard
          title="Período do Evento"
          description="Quando o evento começa e termina, com a duração total."
          icon={LuCalendarDays}
          iconSize={20}
          hasDivider={false}
          className={styles.groupWrapper}
        >
          <div className={styles.content}>
            {startDate ? (
              <>
                <div className={styles.periodGrid}>
                  {isSingleDay ? (
                    <PeriodDateCard
                      iso={startDate}
                      label="Início e término"
                      time={
                        startBounds &&
                        `${startBounds.start} às ${startBounds.end}`
                      }
                    />
                  ) : (
                    <>
                      <PeriodDateCard
                        iso={startDate}
                        label="Início"
                        time={startBounds && `A partir das ${startBounds.start}`}
                      />
                      <LuArrowRight
                        className={styles.periodArrow}
                        size={18}
                        aria-hidden="true"
                      />
                      <PeriodDateCard
                        iso={period.endDate!}
                        label="Término"
                        time={endBounds && `Até as ${endBounds.end}`}
                      />
                    </>
                  )}
                </div>

                <PeriodSummary
                  startDate={startDate}
                  endDate={period.endDate}
                  dayTimeBounds={isSingleDay ? startBounds : null}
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
            {occurrences.length > 0 ? (
              <div className={styles.scheduleBody}>
                {pageDays.map((day) => (
                  <section key={day.date} className={styles.dayGroup}>
                    <h4 className={styles.dayHeader}>
                      <LuCalendarDays size={14} aria-hidden="true" />
                      {formatDayHeader(day.date)}
                    </h4>

                    <div className={styles.slotsList}>
                      {day.occurrences.map(({ key, slot }) => {
                        const minutes = minutesBetween(slot.startTime, slot.endTime);
                        const recurrence = RECURRENCE_LABEL[slot.recurrence];
                        return (
                          <article key={key} className={styles.slotCard}>
                            <div className={styles.slotCardHeader}>
                              <span className={styles.slotTime}>
                                <TbClock aria-hidden />
                                {slot.startTime} – {slot.endTime}
                              </span>
                              {recurrence ? (
                                <span
                                  className={`${styles.recurrenceBadge} ${
                                    slot.recurrence === "weekly"
                                      ? styles["recurrenceBadge--weekly"]
                                      : ""
                                  }`}
                                >
                                  {recurrence}
                                </span>
                              ) : (
                                minutes > 0 && (
                                  <span className={styles.slotDuration}>
                                    {formatMinutes(minutes)}
                                  </span>
                                )
                              )}
                            </div>

                            {slot.meta?.title && (
                              <h4 className={styles.slotTitle}>{slot.meta.title}</h4>
                            )}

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
                        );
                      })}
                    </div>
                  </section>
                ))}

                <ArrowPager
                  page={current}
                  totalPages={totalPages}
                  onPageChange={setPage}
                  rangeLabel={`${first + 1}–${Math.min(first + SLOTS_PER_PAGE, occurrences.length)} de ${occurrences.length} horários`}
                />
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
