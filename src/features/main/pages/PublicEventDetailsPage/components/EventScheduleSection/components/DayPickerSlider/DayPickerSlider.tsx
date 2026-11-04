import React from "react";
import styles from "./DayPickerSlider.module.scss";
import HorizontalScrollSlider from "@/shared/components/media/slider/HorizontalScrollSlider/HorizontalScrollSlider";
import type { DayOccurrences } from "@/features/events/helpers/expand-period-slots";

const MONTHS_PT = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];
const WEEKDAYS_SHORT_PT = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

function parseDayLabel(iso: string) {
    const d = new Date(iso + "T00:00:00");
    return {
        weekday: WEEKDAYS_SHORT_PT[d.getDay()],
        day: d.getDate(),
        month: MONTHS_PT[d.getMonth()],
    };
}

function isToday(iso: string): boolean {
    return iso === new Date().toISOString().slice(0, 10);
}

interface DayPickerSliderProps {
    days: DayOccurrences[];
    selectedIndex: number;
    onSelect: (index: number) => void;
}

const DayPickerSlider: React.FC<DayPickerSliderProps> = ({
    days,
    selectedIndex,
    onSelect,
}) => {
    return (
        <HorizontalScrollSlider buttonVariant="ghost">
            <div className={styles.dayChipsContainer}>
                {days.map((day, i) => {
                    const { weekday, day: dayNum, month } = parseDayLabel(day.date);
                    const isSelected = i === selectedIndex;
                    const today = isToday(day.date);

                    return (
                        <button
                            key={day.date}
                            type="button"
                            className={`${styles.dayChip} ${isSelected ? styles.dayChipSelected : ""} ${today ? styles.dayChipToday : ""} ${day.isExtension ? styles.dayChipExtended : ""}`}
                            onClick={() => onSelect(i)}
                            aria-pressed={isSelected}
                            aria-label={`${weekday}, ${dayNum} de ${month}${today ? " — hoje" : ""}${day.isExtension ? " — dia de prorrogação" : ""}`}
                        >
                            <span className={styles.chipWeekday}>{weekday}</span>
                            <span className={styles.chipDay}>{dayNum}</span>
                            <span className={styles.chipMonth}>{month}</span>
                            {day.isExtension && <span className={styles.chipTag}>Prorrog.</span>}
                            {today && <span className={styles.todayDot} aria-hidden="true" />}
                        </button>
                    );
                })}
            </div>
        </HorizontalScrollSlider>
    );
};

export default DayPickerSlider;