import styles from "./styles.module.css";

export interface UnderlineFilterOption<T = string> {
    label: string;
    value: T;
}

interface UnderlineFilterGroupProps<T = string> {
    options: UnderlineFilterOption<T>[];
    selected: T;
    onChange: (value: T) => void;
}

export const UnderlineFilterGroup = <T extends string>({
    options,
    selected,
    onChange,
}: UnderlineFilterGroupProps<T>) => {
    return (
        <div className={styles.filtersContainer}>
            {options.map((option) => (
                <button
                    key={option.value}
                    className={`${styles.filterButton} ${selected === option.value ? styles.active : ""}`}
                    onClick={() => onChange(option.value)}
                >
                    {option.label}
                </button>
            ))}
        </div>
    );
};
