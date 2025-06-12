import styled from "styled-components";

export const AddEventButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: linear-gradient(90deg, rgb(217, 105, 105), rgb(186, 59, 139));
  color: white;
  padding: 0.75rem 1.5rem;
  font-size: 14px;
  font-weight: 500;
  border: none;
  cursor: pointer;
  border-radius: 10px;
  height: 3.5rem;
  transition: background-color 0.3s ease, transform 0.2s ease;

  &:hover {
    background-color: #7e0909;
    transform: scale(1.04);
  }
`;
