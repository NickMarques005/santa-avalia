import { ToggleGroupProps } from "./types"; 
import styles from "./ToggleGroup.module.scss";
import clsx from "clsx";

const ToggleGroup = <T extends string | number | boolean>({
  options,
  value,
  onChange,
}: ToggleGroupProps<T>) => {
  return (
    <div className={styles.container}>
      {options.map((option) => (
        <button
          key={String(option.value)}
          aria-label={option.ariaLabel || option.label || String(option.value)}
          onClick={() => onChange(option.value)}
          className={clsx(
            styles.toggleButton,
            value === option.value && styles.toggleButtonActive
          )}
        >
          {option.icon && <span>{option.icon}</span>}
          {option.label && <span>{option.label}</span>}
        </button>
      ))}
    </div>
  );
};

export default ToggleGroup;
