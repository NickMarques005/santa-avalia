import { Link } from "react-router-dom";
import styled, { css } from "styled-components";
import { Variant } from "./types";

const variantStyles = {
  admin: css`
    color: #2353e1;

    &:hover {
      color: #5980f4;
    }
  `,
  default: css`
    color: #e12326;

    &:hover {
      color: #f45959;
    }
  `,
  "custom-light-default": css`
    color: #f18587;

    &:hover {
      color: #f4adad;
    }
  `,
  "custom-light-admin": css`
    color: #c1d0fe;

    &:hover {
      color: #dfe7fc;
    }
  `,
  prompt: css`
    text-decoration: underline;
    font-weight: 500;
  `,
};

export const StyledLink = styled(Link)<{ $variant?: Variant }>`
  color: #aa9292;
  text-decoration: underline;
  font-size: 0.95rem;
  cursor: pointer;
  transition: color 0.3s ease;
  letter-spacing: 1px;

  &:hover {
    color: #8c7b7b;
  }

  ${({ $variant }) => $variant && variantStyles[$variant]}
`;
