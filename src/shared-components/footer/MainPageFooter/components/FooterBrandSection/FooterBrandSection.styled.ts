import styled from "styled-components";

export const LogoSection = styled.div`
  display: flex;
  flex-direction: row;
  gap: 1rem;
`;

export const Logo = styled.img`
  width: 160px;
  height: auto;
`;

export const InfoContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
  justify-content: center;
  padding: 1rem;
`;

export const SocialIcons = styled.div`
  display: flex;
  gap: 1rem;

  a {
    transition: opacity 0.3s;

    &:hover {
      opacity: 0.7;
    }
  }
`;
