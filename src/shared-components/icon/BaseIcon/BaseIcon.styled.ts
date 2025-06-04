import styled, { css } from "styled-components";

export const IconWrapper = styled.span<{ hasHover?: boolean }>`
    display: inline-flex;
    align-items: center;
    justify-content: center;

    ${({ hasHover }) =>
        hasHover &&
        css`
            cursor: pointer;
            transition: transform 0.2s ease;

            &:hover {
                transform: scale(1.1);
            }
        `}
`;