import styled from "styled-components";

export const Container = styled.div`
    position: relative;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    background-color: white;
    padding: 0.5rem 0.75rem;
    border: 1px solid #d1d5db;
    border-radius: 0.5rem;
    cursor: pointer;
    user-select: none;
    width: fit-content;
`;

export const Label = styled.span`
    font-size: 0.875rem;
    color: #111827;
`;

export const Dropdown = styled.div`
    position: absolute;
    top: calc(100% + 0.5rem);
    left: 0;
    background-color: white;
    border: 1px solid #d1d5db;
    border-radius: 0.5rem;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    z-index: 10;
    min-width: 150px;
`;

export const Option = styled.div<{ active?: boolean }>`
    padding: 0.5rem 0.75rem;
    cursor: pointer;
    transition: background-color 0.2s;
    color: ${({ active }) => (active ? "white" : "#666")};
    background-color: ${({ active }) => (active ? "#841c1c" : "transparent")};

    &:hover {
        background-color: ${({ active }) =>
            active ? "#841c1c" : "#f3f4f6"};
    }
`;
