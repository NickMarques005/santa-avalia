import styled, { css } from "styled-components";

export const BlockWrapper = styled.div<{ variant?: "light" | "default" }>`
    display: flex;
    flex-direction: column;
    text-align: center;
    padding-block: 6px;
    gap: 6px;

    ${({ variant }) =>
        variant === "light" &&
        css`
            h2 {
                color: white;
            }
            span {
                color: rgb(214, 200, 200);
            }
        `}
`;

export const Title = styled.h2`
    color: #000000;
    font-size: 32px;
    margin: 0;
    line-height: 1;
`;

export const SubTitle = styled.span`
    color: #a4adc0;
    font-size: 18px;
    font-weight: 500;
`;