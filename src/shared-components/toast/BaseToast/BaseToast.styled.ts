import styled, { css, keyframes } from "styled-components";

const fadeSlideUp = keyframes`
    from {
        opacity: 0;
        transform: translateY(40px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
`;

const fadeSlideDown = keyframes`
    from {
        opacity: 1;
        transform: translateY(0);
    }
    to {
        opacity: 0;
        transform: translateY(40px);
    }
`;

export const ToastContainer = styled.div<{ visible: boolean }>`
    background: white;
    border-radius: 10px;
    box-shadow: 0 4px 14px rgba(239, 149, 149, 0.5);
    width: 90%;
    max-width: 400px;
    position: relative;
    cursor: pointer;
    overflow: hidden;

    animation: ${fadeSlideUp} 0.5s ease-out forwards;

    ${({ visible }) =>
            !visible &&
            css`
        animation: ${fadeSlideDown} 0.5s ease forwards;
        `}
`;

export const ProgressBar = styled.div<{ color?: string; width: number }>`
    height: 6px;
    border-radius: 4px;
    position: absolute;
    bottom: 0;
    left: 0;
    background: ${({ color }) => color ?? "black"};
    transition: width 0.1s linear;
    width: ${({ width }) => width}%;
`;