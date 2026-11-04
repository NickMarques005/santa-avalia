import clsx from "clsx";
import BasePillCard from "@/shared/components/display/card/_base/BasePillCard";
import styles from "./ActiveFilterPills.module.scss";
import type { ActiveFilterPillsProps } from "./types";

const ActiveFilterPills = ({ filters, className }: ActiveFilterPillsProps) => {
  if (filters.length === 0) return null;

  return (
    <div className={clsx(styles.row, className)}>
      {filters.map(({ id, ...pill }) => (
        <BasePillCard key={id} background="#ffe5e5" color="#de1212" {...pill} />
      ))}
    </div>
  );
};

export default ActiveFilterPills;
