
import { FilterOption } from "@/shared/types/components/filter";
import styles from "./PillFilterGroup.module.scss";
import clsx from "clsx";

interface PillFilterGroupProps<T = string> {
  options: FilterOption<T>[];
  selected: T;
  onChange: (value: T) => void;
}

function PillFilterGroup<T extends string>({
  options,
  selected,
  onChange,
}: PillFilterGroupProps<T>) {
  return (
    <div className={styles.filtersContainer}>
      {options.map((option) => (
        <button
          key={option.value}
          className={clsx(styles.filterButton, {
            [styles.active]: selected === option.value,
          })}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export default PillFilterGroup;
