import styled, { css, keyframes } from "styled-components";

const showAnimation = keyframes`
  from {
    opacity: 0;
    transform: scale(0.95) translateY(10px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
`;

const hideAnimation = keyframes`
  from {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
  to {
    opacity: 0;
    transform: scale(0.95) translateY(10px);
  }
`;

export const ModalContainer = styled.div<{ isVisible: boolean; isOpen: boolean }>`
  position: absolute;
  top: 110%;
  right: 0;
  background: #fffcfc;
  border-radius: 1rem;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);
  padding: 10px;
  width: 200px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  z-index: 5;
  pointer-events: none;
  opacity: 0;
  transform: scale(0.95) translateY(10px);
  transition: pointer-events 0.3s ease;

  ${({ isVisible, isOpen }) =>
    isVisible
      ? css`
          pointer-events: auto;
          animation: ${showAnimation} 0.3s forwards;
        `
      : isOpen
      ? css`
          pointer-events: none;
          animation: ${hideAnimation} 0.3s forwards;
        `
      : ""}
`;

export const OptionButton = styled.button`
  display: flex;
  align-items: center;
  gap: 10px;
  border: none;
  background: none;
  color: #1c1717;
  font-size: 0.9rem;
  padding: 8px;
  border-radius: 8px;
  transition: background 0.3s;
  cursor: pointer;

  &:hover {
    background-color: #f8eced;
  }
`;
