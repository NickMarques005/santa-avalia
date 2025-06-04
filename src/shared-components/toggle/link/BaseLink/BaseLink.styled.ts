import styled, { css } from "styled-components";
import { Variant } from "./types";

export const Container = styled.div<{ $isToggle: boolean }>`
  cursor: pointer;
  ${({ $isToggle }) =>
    $isToggle &&
    css`
      background: linear-gradient(90deg, #7b2629, #47246a);
      border-radius: 5rem;
      padding: 10px;
    `}
`;

const variantStyles = {
  light: css`
    color: #c66060;

    &:hover {
      color: #ec8989;
    }
  `,
  white: css`
    color: white;
  `,
  "custom-circular-filled": css`
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    width: 3rem;
    height: 3rem;
  `,
  "custom-filled-gray": css`
    background-color: #cbc8c8;
  `,
};

export const Link = styled.a<{ $variant?: Variant }>`
  cursor: pointer;
  text-decoration: none;

  ${({ $variant }) => $variant && variantStyles[$variant]}
`;
