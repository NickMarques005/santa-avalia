import React, { useMemo, useState } from "react";
import styles from "./EventScheduleSection.module.scss";
import MidSection from "@/shared/components/composition/section/MidSection";
import sectionStyles from "../../../../styles/section-header.module.scss";
import { expandPeriodSlots } from "@/features/events/helpers/expand-period-slots";
import DayPickerSlider from "./components/DayPickerSlider/DayPickerSlider";
import DaySlotList from "./components/DaySlotList/DaySlotList";
import type { EventPeriod } from "@/shared/types/features/period/period.types";
import { LuArrowRight } from "react-icons/lu";
interface EventScheduleSectionProps {
  period: EventPeriod;
}
const MONTHS_PT = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];
function formatDateLong(iso?: string | null): string {
  if (!iso) return "";
  const d = new Date(iso + "T00:00:00");
  if (isNaN(d.getTime())) return iso;
  return `${d.getDate()} de ${MONTHS_PT[d.getMonth()]} de ${d.getFullYear()}`;
}
function todayIndex(isoList: string[]): number {
  const today = new Date().toISOString().slice(0, 10);
  const i = isoList.indexOf(today);
  return i >= 0 ? i : 0;
}
const EventScheduleSection: React.FC<EventScheduleSectionProps> = ({
  period
}) => {
  const isDifferentDates = period.startDate !== period.endDate && !!period.endDate;
  const days = useMemo(() => expandPeriodSlots(period), [period]);
  const [selectedIndex, setSelectedIndex] = useState<number>(() => todayIndex(days.map(d => d.date)));
  const selectedDay = days[selectedIndex] ?? null;
  return <MidSection title="Período e Horários" className={sectionStyles.customSection} headerClassName={sectionStyles.customHeader}>
      <div className={styles.body}>
        <div className={styles.dateRow}>
          {period.startDate && <div className={styles.dateCard}>
              <div className={styles.dateCardAccent} />
              <div className={styles.dateCardInner}>
                <span className={styles.dateCardLabel}>
                  {isDifferentDates ? "Início" : "Data"}
                </span>
                <span className={styles.dateCardValue}>
                  {formatDateLong(period.startDate)}
                </span>
              </div>
            </div>}

          {isDifferentDates && <>
              <div className={styles.dateArrow} aria-hidden="true">
                <LuArrowRight size={16} color="#d1d5db" />
              </div>
              <div className={styles.dateCard}>
                <div className={styles.dateCardAccent} />
                <div className={styles.dateCardInner}>
                  <span className={styles.dateCardLabel}>Término</span>
                  <span className={styles.dateCardValue}>
                    {formatDateLong(period.endDate)}
                  </span>
                </div>
              </div>
            </>}
        </div>

        {days.length > 0 && <div className={styles.scheduleBlock}>
            <div className={styles.scheduleHeader}>
              <span className={styles.scheduleLabel}>
                Programação
              </span>
              <span className={styles.scheduleCount}>
                Duração de {days.length} {days.length === 1 ? "dia" : "dias"}
              </span>
            </div>

            <DayPickerSlider days={days} selectedIndex={selectedIndex} onSelect={setSelectedIndex} />

            {selectedDay && <DaySlotList day={selectedDay} />}
          </div>}
      </div>
    </MidSection>;
};
export default EventScheduleSection;