import { FilterOption } from "@/types/components/FilterTypes";
import styles from "./styles.module.css";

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
                    className={`${styles.filterButton} ${selected === option.value ? styles.active : ""
                        }`}
                    onClick={() => onChange(option.value)}
                >
                    {option.label}
                </button>
            ))}
        </div>
    );
}

export default PillFilterGroup;
