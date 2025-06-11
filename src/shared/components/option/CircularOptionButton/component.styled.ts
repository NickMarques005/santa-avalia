import { flexCenter } from "@/shared/styles/styled/mixins";
import styled, { css } from "styled-components";

interface OptionProps {
    selected?: boolean;
    positionVariant?: "up" | "down" | string;
    iconWrapperSize?: number;
}

export const OptionContainer = styled.div<OptionProps>`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 5px;
    cursor: pointer;
    transition: transform 0.2s ease;

    &:hover {
        transform: scale(1.05);
    }

    ${({ positionVariant }) =>
        positionVariant === "up" &&
        css`
        position: relative;
        bottom: 15%;
    `}

    ${({ positionVariant }) =>
            positionVariant === "down" &&
            css`
        position: relative;
    `}
`;

export const IconWrapper = styled.div<OptionProps>`
    ${flexCenter};
    
    background: linear-gradient(0deg, #a83b3b, #ff7373);
    border-radius: 50%;
    
    width: ${({ iconWrapperSize }) => (iconWrapperSize ? `${iconWrapperSize}px` : "4.5rem")};
    height: ${({ iconWrapperSize }) => (iconWrapperSize ? `${iconWrapperSize}px` : "4.5rem")};

    ${({ selected }) =>
        selected &&
        css`
            box-shadow: 0 0 10px 3px rgba(255, 255, 255, 0.6);
        `}
`;

export const Label = styled.span<{ colorVariant?: string }>`
    font-size: 15px;
    font-weight: 600;
    text-align: center;
    color: ${({ colorVariant }) => {
        switch (colorVariant) {
            case "dark-red":
                return "rgb(95, 32, 32)";
            case "white":
                return "#ffffff";
            default:
                return "#000000";
        }
    }};
`;