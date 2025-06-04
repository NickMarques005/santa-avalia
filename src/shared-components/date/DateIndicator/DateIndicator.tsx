import * as Styled from "./DateIndicator.styled";

export interface DateIndicatorProps {
  label: string;
}

const DateIndicator = ({ label }: DateIndicatorProps) => {
  return (
    <Styled.Container>
      <Styled.DateLabel>{label}</Styled.DateLabel>
    </Styled.Container>
  );
};

export default DateIndicator;