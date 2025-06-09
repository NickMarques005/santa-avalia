import styled from "styled-components";

export const FiltersContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  border-bottom: 1px solid rgb(235, 235, 235);
`;

export const FilterButton = styled.button<{ active?: boolean }>`
  padding: 0.8rem;
  background-color: transparent;
  border: none;
  cursor: pointer;
  font-size: 0.9rem;
  color: ${({ active }) => (active ? "rgb(238, 84, 84)" : "#858585")};
  border-bottom: 3px solid
    ${({ active }) => (active ? "#ff5757" : "transparent")};
  transition: all 0.2s ease;

  &:hover {
    color: ${({ active }) => (active ? "rgb(252, 29, 29)" : "#333")};
    border-color: ${({ active }) => (active ? "#ff1212" : "#e0e0e0")};
  }
`;
