import { useCallback, useState } from "react";
import styles from "./styles.module.css";
import { BaseIcon } from "@/shared-components/icon/BaseIcon";
import { SorterOption } from "@/types/components/SorterTypes";

interface SorterDropdownProps<T = string> {
    options: SorterOption<T>[];
    selected: T;
    onChange: (value: T) => void;
    placeholder?: string;
}

const SorterDropdown = <T extends string>({
    options,
    selected,
    onChange,
    placeholder = "Ordenar por",
}: SorterDropdownProps<T>) => {
    const [open, setOpen] = useState(false);

    const selectedLabel =
        options.find((option) => option.value === selected)?.label ||
        placeholder;

    const handleOpen = useCallback(() => {
        setOpen(!open);
    }, [open]);

    const onOptionChange = useCallback((option: SorterOption<T>) => (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
        e.stopPropagation();
        onChange(option.value);
        setOpen(false);
    }, [open]);

    return (
        <div
            className={styles.sorterContainer}
            onClick={handleOpen}
        >
            <BaseIcon name={"FaSort"} size={18} color={"#6b7280"} />
            <span className={styles.sorterLabel}>{selectedLabel}</span>
            <BaseIcon
                name={"FaChevronDown"}
                size={15}
                color={"#6b7280"}
                style={{ transform: open ? "rotate(180deg)" : "rotate(0)" }}
            />
            {open && (
                <div className={styles.sorterDropdown}>
                    {options.map((option) => (
                        <div
                            key={option.value}
                            className={`${styles.sorterOption} ${selected === option.value
                                ? styles.active
                                : ""
                                }`}
                            onClick={onOptionChange(option)}
                        >
                            {option.label}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default SorterDropdown;