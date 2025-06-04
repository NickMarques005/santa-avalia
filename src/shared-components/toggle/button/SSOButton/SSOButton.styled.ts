import styled, { css } from "styled-components";

interface ContainerProps {
  $variant?: "default" | "admin";
  $disabled?: boolean;
}

export const Container = styled.button<ContainerProps>`
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: white;
  box-shadow: 0 2px 14px rgba(0, 0, 0, 0.06);
  border-radius: 10px;
  padding-block: 0.5rem;
  width: 100%;
  border: none;
  appearance: none;
  cursor: pointer;
  transition: all 0.3s ease;

  ${({ $disabled }) =>
    $disabled &&
    css`
      opacity: 0.7;
      cursor: not-allowed;
    `}

  ${({ $variant, $disabled }) =>
    !$disabled &&
    css`
      &:hover {
        transform: scale(1.03);
        box-shadow: ${$variant === "admin"
          ? "0 4px 20px rgba(10, 75, 241, 0.15)"
          : "0 4px 20px rgba(241, 10, 10, 0.15)"};
      }
    `}
`;

export const Icon = styled.img`
  width: 24px;
  height: 24px;
  object-fit: contain;
`;
