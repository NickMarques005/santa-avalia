import styled, { css } from "styled-components";

interface ContainerProps {
    $isDisabled?: boolean;
}

export const BaseButtonContainer = styled.button<ContainerProps>`
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(90deg, #607cd7, #ff1530);
    border-radius: 40px;
    font-weight: 700;
    width: 100%;
    padding-block: 1rem;
    border: 1px solid #ffdada;
    transition: all 0.2s ease;
    gap: 0.5rem;
    cursor: pointer;

    ${({ $isDisabled }) =>
        $isDisabled &&
        css`
        opacity: 0.7;
        cursor: not-allowed;

        &:hover {
            transform: none;
        }
        `}

    &:hover {
        transform: scale(1.02);
        background: linear-gradient(90deg, #738ee6, #f3495d);
    }
`;

export const BaseLabel = styled.label`
    font-size: 16px;
    font-weight: 600;
    color: white;
    cursor: pointer;
`;
