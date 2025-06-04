import styled from "styled-components";

export const Container = styled.button`
  display: flex;
  align-items: center;
  gap: 10px;
  border: none;
  background: linear-gradient(110deg, #be3539, #8f67ae);
  border-radius: 3rem;
  cursor: pointer;
  transition: background 0.3s ease;
  height: 100%;
  padding-inline: 10px;

  &:hover {
    background: linear-gradient(110deg, #d94a51, #7c6ace);
  }
`;

export const Avatar = styled.div`
  border-radius: 50%;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const AvatarImage = styled.img`
  height: 1.8rem;
  width: 1.8rem;
  object-fit: contain;
`;

export const UserName = styled.label`
  font-size: 0.9rem;
  color: #ffffff;
  font-weight: 500;
  cursor: pointer;
`;
