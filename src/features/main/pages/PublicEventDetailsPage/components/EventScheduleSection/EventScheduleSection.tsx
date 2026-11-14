import React, { useMemo, useState } from "react";
import styles from "./EventScheduleSection.module.scss";
import MidSection from "@/shared/components/composition/section/MidSection";
import sectionStyles from "../../../../styles/section-header.module.scss";
import { expandPeriodSlots } from "@/features/events/helpers/expand-period-slots";
import DayPickerSlider from "./components/DayPickerSlider/DayPickerSlider";
import DaySlotList from "./components/DaySlotList/DaySlotList";
import type { DayOccurrences } from "@/features/events/helpers/expand-period-slots";
import type { PublicEventExtension } from "@/features/events/types/event.public.types";
import type { EventPeriod } from "@/shared/types/features/period/period.types";
import { LuArrowRight, LuCalendarPlus } from "react-icons/lu";

interface EventScheduleSectionProps {
  period: EventPeriod;
  extension: PublicEventExtension | null;
}

const MONTHS_PT = [
  "Jan",
  "Fev",
  "Mar",
  "Abr",
  "Mai",
  "Jun",
  "Jul",
  "Ago",
  "Set",
  "Out",
  "Nov",
  "Dez",
];

function formatDateLong(iso?: string | null): string {
  if (!iso) return "";
  const d = new Date(iso + "T00:00:00");
  if (isNaN(d.getTime())) return iso;
  return `${d.getDate()} de ${MONTHS_PT[d.getMonth()]} de ${d.getFullYear()}`;
}

/** Fim prorrogado com hora (no fuso do evento): o dia sozinho não diz se foram só algumas horas a mais. */
function formatDateTimeLong(iso: string, timeZone?: string): string {
  const d = new Date(iso);
  if (isNaN(d.getTime())) return "";
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("pt-BR", {
      day: "numeric",
      month: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
      ...(timeZone ? { timeZone } : {}),
    })
      .formatToParts(d)
      .map((p) => [p.type, p.value]),
  );
  return `${Number(parts.day)} de ${MONTHS_PT[Number(parts.month) - 1]} de ${parts.year} às ${parts.hour}:${parts.minute}`;
}

/** Dias do período + dias criados pela prorrogação (marcados com `isExtension`), em ordem. */
function withExtensionDays(
  days: DayOccurrences[],
  extension: PublicEventExtension | null,
): DayOccurrences[] {
  if (!extension?.days.length) return days;
  const extra = new Set(extension.days);
  const merged = days.map((d) =>
    extra.has(d.date) ? { ...d, isExtension: true } : d,
  );
  const known = new Set(days.map((d) => d.date));
  extension.days.forEach((date) => {
    if (!known.has(date)) merged.push({ date, slots: [], isExtension: true });
  });
  return merged.sort((a, b) => a.date.localeCompare(b.date));
}

function todayIndex(isoList: string[]): number {
  const today = new Date().toISOString().slice(0, 10);
  const i = isoList.indexOf(today);
  return i >= 0 ? i : 0;
}

const EventScheduleSection: React.FC<EventScheduleSectionProps> = ({
  period,
  extension,
}) => {
  const isDifferentDates =
    period.startDate !== period.endDate && !!period.endDate;
  const days = useMemo(
    () => withExtensionDays(expandPeriodSlots(period), extension),
    [period, extension],
  );
  const [selectedIndex, setSelectedIndex] = useState<number>(() =>
    todayIndex(days.map((d) => d.date)),
  );
  const selectedDay = days[selectedIndex] ?? null;

  return (
    <MidSection
      title="Período e Horários"
      className={sectionStyles.customSection}
      headerClassName={sectionStyles.customHeader}
    >
      <div className={styles.body}>
        <div className={styles.dateRow}>
          {period.startDate && (
            <div className={styles.dateCard}>
              <div className={styles.dateCardAccent} />
              <div className={styles.dateCardInner}>
                <span className={styles.dateCardLabel}>
                  {isDifferentDates ? "Início" : "Data"}
                </span>
                <span className={styles.dateCardValue}>
                  {formatDateLong(period.startDate)}
                </span>
              </div>
            </div>
          )}

          {isDifferentDates && (
            <>
              <div className={styles.dateArrow} aria-hidden="true">
                <LuArrowRight size={18} color="#b5b9bf" />
              </div>
              <div className={styles.dateCard}>
                <div className={styles.dateCardAccent} />
                <div className={styles.dateCardInner}>
                  <span className={styles.dateCardLabel}>
                    {extension ? "Término original" : "Término"}
                  </span>
                  <span className={styles.dateCardValue}>
                    {formatDateLong(period.endDate)}
                  </span>
                </div>
              </div>
            </>
          )}

          {extension && (
            <>
              <div className={styles.dateArrow} aria-hidden="true">
                <LuArrowRight size={18} color="#b5b9bf" />
              </div>
              <div className={`${styles.dateCard} ${styles.dateCardExtended}`}>
                <div className={styles.dateCardAccent} />
                <div className={styles.dateCardInner}>
                  <span className={styles.dateCardLabel}>
                    <LuCalendarPlus size={12} /> Prorrogado até
                  </span>
                  <span className={styles.dateCardValue}>
                    {formatDateTimeLong(extension.newEndAt, period.timezone)}
                  </span>
                </div>
              </div>
            </>
          )}
        </div>

        {days.length > 0 && (
          <div className={styles.scheduleBlock}>
            <div className={styles.scheduleHeader}>
              <span className={styles.scheduleLabel}>Programação</span>
              <span className={styles.scheduleCount}>
                Duração de {days.length} {days.length === 1 ? "dia" : "dias"}
                {extension?.days.length
                  ? ` (${extension.days.length} de prorrogação)`
                  : ""}
              </span>
            </div>

            <DayPickerSlider
              days={days}
              selectedIndex={selectedIndex}
              onSelect={setSelectedIndex}
            />

            {selectedDay && <DaySlotList day={selectedDay} />}
          </div>
        )}
      </div>
    </MidSection>
  );
};

export default EventScheduleSection;
