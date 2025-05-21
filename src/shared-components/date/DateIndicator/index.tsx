import styles from "./date-indicator.module.css";

interface DateIndicatorProps {
  label: string;
}

const DateIndicator = ({ label }: DateIndicatorProps) => {
  return (
    <div className={styles.dateIndicator}>
      <span>{label}</span>
    </div>
  );
};

export default DateIndicator;