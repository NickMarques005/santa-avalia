import styled, { css } from "styled-components";

interface OptionProps {
    selected?: boolean;
    variant?: string;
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

    ${({ variant }) =>
        variant === "role-option-position-up" &&
        css`
            position: relative;
            bottom: 15%;
        `}

    ${({ variant }) =>
        variant === "role-option-position-down" &&
        css`
            position: relative;
        `}
`;

export const IconWrapper = styled.div<OptionProps>`
    background: linear-gradient(0deg, #a83b3b, #ff7373);
    border-radius: 50%;
    padding: 2rem;

    ${({ selected }) =>
        selected &&
        css`
            box-shadow: 0 0 10px 3px rgba(255, 255, 255, 0.6);
        `}
`;

export const Label = styled.span<OptionProps>`
    font-size: 15px;
    font-weight: 600;
    text-align: center;
    color: ${({ variant }) =>
        variant === "custom-dark-red" ? "rgb(95, 32, 32)" : "white"};
`;