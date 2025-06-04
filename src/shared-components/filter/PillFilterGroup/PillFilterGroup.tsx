import { FilterOption } from "@/types/components/filter";
import * as Styled from "./PillFilterGroup.styled";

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
        <Styled.FiltersContainer>
            {options.map((option) => (
                <Styled.FilterButton
                    key={option.value}
                    active={selected === option.value}
                    onClick={() => onChange(option.value)}
                >
                    {option.label}
                </Styled.FilterButton>
            ))}
        </Styled.FiltersContainer>
    );
}

export default PillFilterGroup;
