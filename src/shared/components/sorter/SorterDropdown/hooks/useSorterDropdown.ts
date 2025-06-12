import { SorterOption } from "@/shared/types/components/sorter";
import { useCallback, useState } from "react";

export const useSorterDropdown = <T extends string>(
    options: SorterOption<T>[],
    selected: T,
    onChange: (value: T) => void,
    placeholder: string
) => {
    const [open, setOpen] = useState(false);

    const selectedLabel =
        options.find((option) => option.value === selected)?.label ||
        placeholder;

    const handleOpen = useCallback(() => {
        setOpen(!open);
    }, [open]);

    const onOptionChange = useCallback(
        (option: SorterOption<T>) => (e: React.MouseEvent<HTMLDivElement>) => {
            e.stopPropagation();
            onChange(option.value);
            setOpen(false);
        },
        [onChange]
    );

    return {
        open,
        handleOpen,
        selectedLabel,
        onOptionChange,
    };
};
