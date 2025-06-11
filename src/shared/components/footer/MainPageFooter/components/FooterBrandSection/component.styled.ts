import media from "@/shared/styles/styled/media";
import styled from "styled-components";

export const LogoSection = styled.div`
  display: flex;
  flex-direction: row;
  gap: 1rem;

  ${media.laptop`
    flex-direction: column;
    align-items: center;
    text-align: center;
  `}
`;

export const Logo = styled.img`
  width: 150px;
  height: 70%;
  object-fit: contain;

  ${media.mobile`
    width: 120px;
  `}
`;

export const InfoContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
  justify-content: center;
  padding: 1rem;

  ${media.tablet`
    padding: 0;
    align-items: center;
  `}
`;

export const SocialIcons = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-start;
  gap: 1rem;

  ${media.laptop`
    justify-content: center;
  `}

  a {
    transition: opacity 0.3s;

    &:hover {
      opacity: 0.7;
    }
  }
`;