import styles from "./DateIndicator.module.scss";

export interface DateIndicatorProps {
  label: string;
}

const DateIndicator = ({ label }: DateIndicatorProps) => {
  return (
    <div className={styles.container}>
      <span className={styles.dateLabel}>{label}</span>
    </div>
  );
};

export default DateIndicator;