import styled from "styled-components";

export const FiltersContainer = styled.div`
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
`;

export const FilterButton = styled.button<{ active?: boolean }>`
  padding: 0.6rem 1rem;
  background-color: ${({ active }) => (active ? "#841c1c" : "#fbfbfb")};
  border: 1px solid ${({ active }) => (active ? "rgb(235, 158, 158)" : "#858585")};
  border-radius: 45px;
  cursor: pointer;
  font-size: 0.9rem;
  color: ${({ active }) => (active ? "white" : "#858585")};
  transition: all 0.2s ease-in;

  &:hover {
    background-color: ${({ active }) => (active ? "#ae2525" : "#e6e6e6")};
    transform: scale(1.03);
  }
`;
