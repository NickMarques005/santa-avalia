import styled, { css } from "styled-components";

export const CheckboxContainer = styled.label<{
    isAdmin?: boolean;
    disabled?: boolean;
}>`
    display: flex;
    align-items: center;
    gap: 0.4rem;
    font-size: 0.95rem;
    color: #aa9292;
    cursor: pointer;
    user-select: none;
    transition: 0.2s ease;

    ${({ disabled }) =>
        disabled &&
        css`
            opacity: 0.85;
            pointer-events: none;
        `}
`;

export const HiddenCheckbox = styled.input.attrs({ type: "checkbox" })<{
    isAdmin?: boolean;
}>`
    appearance: none;
    -webkit-appearance: none;
    background-color: transparent;
    border: 2px solid #af9696;
    border-radius: 4px;
    width: 18px;
    height: 18px;
    position: relative;
    cursor: pointer;
    box-shadow: 0 0 4px rgba(0, 0, 0, 0.15);
    transition: all 0.2s ease-in-out;

    &:checked {
        background-color: ${({ isAdmin }) =>
            isAdmin ? "#5988f4" : "#f45959"};
        border-color: ${({ isAdmin }) =>
            isAdmin ? "#595cf4" : "#f45959"};
    }

    &:checked::after {
        content: "✔";
        color: white;
        font-size: 12px;
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
    }
`;

export const Label = styled.span`
    cursor: pointer;
`;
