import styled from "styled-components";

export const BottomSection = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.85rem;
  color: #ccc;
  text-align: center;

  a {
    color: #ccc;
    text-decoration: underline;
    transition: color 0.3s;

    &:hover {
      color: #e88b8b;
    }
  }
`;
