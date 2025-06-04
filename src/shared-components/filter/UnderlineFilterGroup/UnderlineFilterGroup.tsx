import * as Styled from "./UnderlineFilterGroup.styled";
import {
  UnderlineFilterGroupProps
} from "./types";

const UnderlineFilterGroup = <T extends string>({
  options,
  selected,
  onChange,
}: UnderlineFilterGroupProps<T>) => {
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
};

export default UnderlineFilterGroup;
