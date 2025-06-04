import styled, { css } from "styled-components";

interface ContainerProps {
  $isAdmin: boolean;
  $isDisabled: boolean;
}

export const Container = styled.button<ContainerProps>`
  border-radius: 8px;
  color: white;
  font-weight: 700;
  font-size: 16px;
  width: 100%;
  height: 3rem;
  border: 1px solid #ffdada;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  gap: 0.5rem;

  background: ${({ $isAdmin }) =>
    $isAdmin
      ? "linear-gradient(90deg, #29206A, #3B76F4)"
      : "linear-gradient(90deg, #29206A, #F43B47)"};

  &:hover {
    background: ${({ $isAdmin }) =>
      $isAdmin
        ? "linear-gradient(90deg, #3c318f, #608ce9)"
        : "linear-gradient(90deg, #42369b, #ff2d3e)"};
    ${({ $isDisabled }) =>
      $isDisabled &&
      css`
        background: ${({ $isAdmin }) =>
          $isAdmin
            ? "linear-gradient(90deg, #29206A, #3B76F4)"
            : "linear-gradient(90deg, #29206A, #F43B47)"};
        transform: none;
      `}
  }

  ${({ $isDisabled }) =>
    $isDisabled &&
    css`
      cursor: not-allowed;
      opacity: 0.7;
    `}
`;

export const Label = styled.label`
  cursor: pointer;
`;
