import { css } from "styled-components";

/**
 * Conjunto de estilos CSS reutilizáveis com styled-components, como centralizar flex, 
 * esconder visualmente, texto truncado, estilo circular, reset básico para botões, efeitos de hover, etc.
 */

export const flexCenter = css`
    display: flex;
    justify-content: center;
    align-items: center;
`;

export const visuallyHidden = css`
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(1px, 1px, 1px, 1px);
    white-space: nowrap;
`;

export const truncateText = css`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`;

export const circleStyle = css`
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
`;

export const buttonResetBase = css`
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    font-weight: 700;
    border: none;
    cursor: pointer;
    transition: all 0.3s ease;
`;

export const disabledStyle = css`
    opacity: 0.7;
    cursor: not-allowed;

    &:hover {
        transform: none;
    }
`;

export const hoverScale = css`
    &:hover {
        transform: scale(1.03);
    }
`;

export const imageCover = css`
    width: 100%;
    height: 100%;
    object-fit: cover;
`;