import media from "@/shared/styles/styled/media";
import styled from "styled-components";

export const LinksContainer = styled.div`
  display: flex;
  flex-direction: row;
  gap: 3rem;
`;

export const LinkSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
`;

export const SectionTitle = styled.h4`
  margin-bottom: 0.6rem;
  font-weight: 700;
  font-size: 1.1rem;
`;

export const LinkItem = styled.a`
  color: #f1f1f1;
  text-decoration: none;
  font-size: 0.95rem;
  transition: color 0.3s;

  &:hover {
    color: #e88b8b;
  }
`;
