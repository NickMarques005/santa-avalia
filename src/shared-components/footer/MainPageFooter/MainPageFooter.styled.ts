import styled from "styled-components";

export const Footer = styled.footer`
  width: 100%;
  background: radial-gradient(
    circle,
    rgba(94, 22, 45, 0.9) 0%,
    rgba(30, 10, 15, 1) 100%
  );
  color: #fff8f8;
  padding: 4rem 2rem 2rem 2rem;
`;

export const Wrapper = styled.div`
  width: 100%;
  max-width: 1100px;
  margin: 0 auto;
`;

export const TopSection = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 3rem;
  padding-bottom: 2rem;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 2rem;
    justify-items: center;
    text-align: center;
  }
`;

export const Divider = styled.div`
  width: 100%;
  height: 1px;
  background-color: rgba(255, 255, 255, 0.2);
  margin-bottom: 1.5rem;
`;
