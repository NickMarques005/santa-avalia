import styled from "styled-components";

export const CalendarButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background-color: transparent;
  color: #333;
  padding: 0.75rem 1.25rem;
  font-size: 14px;
  font-weight: 500;
  border: none;
  cursor: pointer;
  transition: background-color 0.3s ease;
  height: 3.5rem;
  border-radius: 10px;

  &:hover {
    background-color: #f0f0f0;
  }
`;
