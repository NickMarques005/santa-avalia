import { BaseIcon } from "@/shared-components/icon/BaseIcon";
import { useSorterDropdown } from "./hooks/useSorterDropdown";
import * as Styled from "./SorterDropdown.styled";
import { SorterDropdownProps } from "./types";

const SorterDropdown: React.FC<SorterDropdownProps> = ({
    options,
    selected,
    onChange,
    placeholder = "Ordenar por",
}) => {
    const { open, handleOpen, selectedLabel, onOptionChange } =
        useSorterDropdown(options, selected, onChange, placeholder);

    return (
        <Styled.Container onClick={handleOpen}>
            <BaseIcon name="FaSort" size={18} color="#6b7280" />
            <Styled.Label>{selectedLabel}</Styled.Label>
            <BaseIcon
                name="FaChevronDown"
                size={15}
                color="#6b7280"
                style={{
                    transform: open ? "rotate(180deg)" : "rotate(0)",
                    transition: "transform 0.2s ease",
                }}
            />
            {open && (
                <Styled.Dropdown>
                    {options.map((option) => (
                        <Styled.Option
                            key={option.value}
                            active={selected === option.value}
                            onClick={onOptionChange(option)}
                        >
                            {option.label}
                        </Styled.Option>
                    ))}
                </Styled.Dropdown>
            )}
        </Styled.Container>
    );
};

export default SorterDropdown;
