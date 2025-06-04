import { ToggleGroupProps } from "./types";
import * as Styled from "./ToggleGroup.styled";

const ToggleGroup = <T extends string | number | boolean>({
    options,
    value,
    onChange,
}: ToggleGroupProps<T>) => {
    return (
        <Styled.Container>
            {options.map((option) => (
                <Styled.ToggleButton
                    key={String(option.value)}
                    active={value === option.value}
                    onClick={() => onChange(option.value)}
                    aria-label={
                        option.ariaLabel || option.label || String(option.value)
                    }
                >
                    {option.icon && <span>{option.icon}</span>}
                    {option.label && <span>{option.label}</span>}
                </Styled.ToggleButton>
            ))}
        </Styled.Container>
    );
};

export default ToggleGroup;
