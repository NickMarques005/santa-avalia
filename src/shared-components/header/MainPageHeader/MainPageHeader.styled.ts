import styled, { css } from "styled-components";

export const Header = styled.header<{ visible: boolean }>`
  position: fixed;
  top: 2.8rem;
  left: 50%;
  transform: translate(-50%, -20px);
  opacity: 0;
  transition: opacity 0.6s ease, transform 0.6s ease;
  padding: 10px;
  border-radius: 50px;
  background: linear-gradient(90deg, #ffffff, #feebeb);
  justify-content: space-between;
  display: inline-flex;
  align-items: center;
  max-width: 70%;
  width: 50rem;
  height: 4rem;
  box-shadow: rgba(50, 50, 93, 0.5) 0px 20px 50px -10px,
    rgba(0, 0, 0, 0.3) 0px 15px 30px -15px;
  z-index: 5;
  will-change: transform, opacity;

  ${({ visible }) =>
    visible &&
    css`
      opacity: 1;
      transform: translate(-50%, 0);
    `}
`;
