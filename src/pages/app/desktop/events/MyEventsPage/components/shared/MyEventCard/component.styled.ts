import styled, { css } from "styled-components";

export const Card = styled.div<{ $isSketch: boolean }>`
  background-color: rgb(243, 243, 243);
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  transition: all 0.3s ease;
  overflow: hidden;

  ${({ $isSketch }) =>
    $isSketch &&
    css`
      opacity: 0.76;
      &:hover {
        box-shadow: none;
        transform: scale(1.03);
      }
    `}

  &:hover {
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
    transform: scale(1.07);
  }
`;

export const CardHeader = styled.div<{ $isSketch: boolean }>`
  position: relative;
  display: flex;
  align-items: flex-end;
  height: 180px;
  background: radial-gradient(circle at center, rgba(255, 255, 255, 0.05), rgba(0, 0, 0, 0.5)),
    linear-gradient(120deg, rgb(138, 71, 71), rgb(174, 76, 84));
  background-size: cover;
  background-position: center;
  border-top-left-radius: 12px;
  border-top-right-radius: 12px;
  overflow: hidden;

  ${({ $isSketch }) =>
    $isSketch &&
    css`
      background: radial-gradient(circle at center, rgba(255, 255, 255, 0.05), rgba(0, 0, 0, 0.5)),
        linear-gradient(120deg, rgb(133, 94, 94), rgb(177, 113, 118));
    `}
`;

export const CardHeaderOverlay = styled.div`
  backdrop-filter: blur(6px);
  background-color: rgba(50, 50, 50, 0.45);
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
`;

export const HeaderLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

export const EventImageContainer = styled.div`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  overflow: hidden;
  background-color: #ffffff55;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const EventImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

export const PlaceholderIconContainer = styled.div`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: radial-gradient(circle at center, rgba(2, 1, 1, 0.112), rgba(91, 45, 45, 0.9));
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const CardNameTitle = styled.h3`
  font-size: 17px;
`;

export const CardInfo = styled.div`
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const Description = styled.p`
  font-size: 14px;
  color: #444;
`;

export const InfoRowsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`;

export const InfoRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

export const InfoText = styled.span`
  color: #555;
  font-size: 0.875rem;
`;

export const MembersContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 10px;
`;

export const MembersText = styled.span`
  font-size: 0.875rem;
  color: #374151;
`;

export const ActionButton = styled.button`
  align-self: flex-start;
  padding: 1rem 1.5rem;
  background-color: #c62828;
  color: white;
  font-size: 14px;
  border: none;
  border-radius: 50px;
  cursor: pointer;
  transition: all 0.4s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;

  &:hover {
    background-color: #7e0909;
    transform: scale(1.04);
  }
`;
