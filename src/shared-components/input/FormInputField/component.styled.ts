import styled, { css } from "styled-components";

export const Container = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
`;

export const ErrorMessage = styled.span<{ color?: "light" | "default" | string }>`
  font-size: 0.75rem;
  margin-top: 0.25rem;
  margin-left: 0.5rem;

  ${({ color }) =>
    color === "light" ?
    css`
              color:rgb(247, 177, 177);
        `
    : 
    color === "default" && 
    css`
              color: #ff4d4f;
        `
    }
    
`;
