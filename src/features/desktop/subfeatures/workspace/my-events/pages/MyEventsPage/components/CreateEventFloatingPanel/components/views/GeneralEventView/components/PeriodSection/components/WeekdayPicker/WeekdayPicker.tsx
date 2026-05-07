import React from "react";
import styles from "./WeekdayPicker.module.scss";

const weekdaysList = [
  { label: "Dom", value: 0 },
  { label: "Seg", value: 1 },
  { label: "Ter", value: 2 },
  { label: "Qua", value: 3 },
  { label: "Qui", value: 4 },
  { label: "Sex", value: 5 },
  { label: "Sáb", value: 6 },
];

type Props = {
  value?: number[];
  onChange: (next: number[]) => void;
};

const WeekdayPicker: React.FC<Props> = ({ value = [], onChange }) => {
  const toggle = (v: number) => {
    const s = new Set(value);
    if (s.has(v)) s.delete(v);
    else s.add(v);
    onChange(Array.from(s).sort());
  };

  return (
    <div className={styles.weekdays}>
      {weekdaysList.map((w) => {
        const active = value.includes(w.value);
        return (
          <button
            key={w.value}
            type="button"
            className={`${styles.weekdayBtn} ${active ? styles.active : ""}`}
            onClick={() => toggle(w.value)}
            aria-pressed={active}
          >
            {w.label}
          </button>
        );
      })}
    </div>
  );
};

export default WeekdayPicker;
