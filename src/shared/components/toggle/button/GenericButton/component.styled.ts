import media from "@/shared/styles/styled/media";
import { theme } from "@/shared/styles/styled/theme";
import styled, { css } from "styled-components";

interface ContainerProps {
  $variant: "main" | "no-color" | "default";
}

export const Container = styled.button<ContainerProps>`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 15px;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 500;
  border-radius: 3rem;
  border: none;
  transition: all 0.3s ease;

  ${({ $variant }) => {
    switch ($variant) {
      case "main":
        return css`
          color: white;
          background: linear-gradient(110deg, #be3539, #8f67ae);
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
          padding: 1.1rem 2rem;
          border-radius: 15px;
          transition: transform 0.2s ease;

          &:hover {
            background: linear-gradient(110deg, #d94a51, #7c6ace);
            box-shadow: 0 6px 14px rgba(0, 0, 0, 0.3);
            transform: scale(1.05);
          }

        `;
      case "no-color":
        return css`
          background: none;
        `;
      default:
        return css`
          background: linear-gradient(90deg, #7b2629, #47246a);
          padding: 12px 24px;

          &:hover {
            filter: brightness(1.1);
          }
        `;
    }
  }}
`;

export const Label = styled.label`
  font-size: 0.875rem;
  color: #fffcfc;
  cursor: pointer;

  ${media.laptop`
    font-size: 0.9rem;
  `}
`;
