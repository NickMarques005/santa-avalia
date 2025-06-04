import styled, { css } from "styled-components";

export const Container = styled.div`
    display: flex;
    gap: 0.5rem;
`;

export const ToggleButton = styled.button<{ active: boolean }>`
    display: flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.4rem 0.6rem;
    border: 1px solid #f8f8f8;
    background-color: #f5f5f5;
    border-radius: 8px;
    cursor: pointer;
    transition: background-color 0.2s ease;

    &:hover {
        background-color: #d9cfcf;
    }

    ${({ active }) =>
        active &&
        css`
            background-color: #e2dada;
            color: white;
            border-color: #e8e8e8;
        `}
`;
