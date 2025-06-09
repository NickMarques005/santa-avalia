import styled from "styled-components";

export const ControlsWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: 100%;
`;

export const FilterWrapper = styled.div`
  min-height: 3.5rem;
`;

export const ControlsRow = styled.div<{ $calendarView: boolean }>`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
  justify-content: ${({ $calendarView }) =>
    $calendarView ? "flex-end" : "space-between"};
  width: 100%;
`;
