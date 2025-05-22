import { ToggleOption } from "@/types/components/ToggleTypes";
import styles from "./styles.module.css";

interface ToggleGroupProps<T> {
    options: ToggleOption[];
    value: T;
    onChange: (value: ToggleOption["value"]) => void;
}

export const ToggleGroup = <T,>({ options, value, onChange }: ToggleGroupProps<T>) => {
    return (
        <div className={styles.toggleGroup}>
            {options.map((option) => (
                <button
                    key={String(option.value)}
                    className={value === option.value ? styles.active : ""}
                    onClick={() => onChange(option.value)}
                    aria-label={option.ariaLabel || option.label || String(option.value)}
                >
                    {option.icon && <span>{option.icon}</span>}
                    {option.label && <span>{option.label}</span>}
                </button>
            ))}
        </div>
    );
};