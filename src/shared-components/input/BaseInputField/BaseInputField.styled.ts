import styled, { css } from "styled-components";

export const Container = styled.div<{
    variant?: string;
    disabled?: boolean;
}>`
    display: flex;
    align-items: center;
    border: 1.5px solid #9e9cc1;
    border-radius: 8px;
    background-color: #f3f3f3;
    padding: 0.6rem 0.8rem;
    width: 100%;
    gap: 0.5rem;
    box-sizing: border-box;
    position: relative;

    ${({ disabled }) =>
        disabled &&
        css`
            opacity: 0.6;
            pointer-events: none;
        `}

    ${({ variant }) =>
        variant === "custom-generic-input-rounded" &&
        css`
            padding: 0.8rem 1rem;
            border-radius: 50px;
            background-color: #3b121291;
            border: 1px solid #c5abab;
        `}
`;

export const IconContainer = styled.div<{ pressable?: boolean }>`
    display: flex;
    align-items: center;
    justify-content: center;
    ${({ pressable }) =>
        pressable &&
        css`
            cursor: pointer;
            transition: transform 0.2s ease;
            &:hover {
                transform: scale(1.1);
            }
        `}
`;

export const Divider = styled.div`
    width: 1px;
    height: 1.5rem;
    background-color: #ccc;
    margin-left: 0.5rem;
`;

export const InputContainer = styled.div`
    flex: 1;
    display: flex;
`;

export const Input = styled.input<{ variant?: string }>`
    flex: 1;
    border: none;
    background-color: transparent;
    font-size: 0.88rem;
    font-weight: 500;
    color: #635b5b;
    outline: none;
    letter-spacing: 0.5px;

    &::placeholder {
        color: #a29e9e;
    }

    ${({ variant }) =>
        variant === "custom-generic-input-rounded" &&
        css`
            color: white;
            font-size: 16px;
            &::placeholder {
                color: #b3b1b1;
            }
        `}

    &:autofill,
    &:autofill:hover,
    &:autofill:focus,
    &:autofill:active {
        background-color: transparent !important;
        box-shadow: 0 0 0px 1000px transparent inset !important;
        -webkit-box-shadow: 0 0 0px 1000px transparent inset !important;
        -webkit-text-fill-color: ${({ variant }) =>
            variant === "custom-generic-input-rounded" ? "white" : "#635b5b"} !important;
        transition: background-color 5000s ease-in-out 0s;
    }
`;