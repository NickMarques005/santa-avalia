import React from "react";
import styles from "./DaySlotList.module.scss";
import type { DayOccurrences } from "@/features/events/helpers/expand-period-slots";
import VerticalDivider from "@/shared/components/primitives/divider/VerticalDivider";
import { LuCalendarPlus, LuClock } from "react-icons/lu";
const MONTHS_PT = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];
const WEEKDAYS_FULL_PT = ["Domingo", "Segunda-feira", "Terça-feira", "Quarta-feira", "Quinta-feira", "Sexta-feira", "Sábado"];
function formatDayFull(iso: string): string {
  const d = new Date(iso + "T00:00:00");
  return `${WEEKDAYS_FULL_PT[d.getDay()]}, ${d.getDate()} de ${MONTHS_PT[d.getMonth()]}`;
}
interface DaySlotListProps {
  day: DayOccurrences;
}
const DaySlotList: React.FC<DaySlotListProps> = ({
  day
}) => {
  return <div className={styles.container}>
      <div className={styles.dayLabel}>
        <LuClock size={16} color="#666" />
        <span>{formatDayFull(day.date)}</span>
      </div>

      {day.isExtension && <div className={styles.extensionNotice}>
          <LuCalendarPlus size={14} />
          <span>Dia de prorrogação — o evento foi estendido para esta data.</span>
        </div>}

      <div className={styles.slotList}>
        {day.slots.length === 0 && <span className={styles.slotTitleEmpty}>Sem sessões programadas para este dia.</span>}
        {day.slots.map((slot, i) => <div key={i} className={styles.slotRow}>
            <div className={styles.slotTimeWrap}>
              <span className={styles.slotTimeStart}>{slot.startTime}</span>
              <span className={styles.slotTimeSep}>–</span>
              <span className={styles.slotTimeEnd}>{slot.endTime}</span>
            </div>

            <VerticalDivider color={"#d5d5d5"} thickness={"1px"} height={"15px"} className={styles.customDivider} />

            <div className={styles.slotInfo}>
              {slot.title ? <span className={styles.slotTitle}>{slot.title}</span> : <span className={styles.slotTitleEmpty}>Sessão {i + 1}</span>}
            </div>
          </div>)}
      </div>
    </div>;
};
export default DaySlotList;