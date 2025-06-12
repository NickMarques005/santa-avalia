import styled from "styled-components";

export const Card = styled.div`
  background-color: #fafafa;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  width: 280px;
  margin: 15px;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
  }
`;

export const CardHeader = styled.div`
  position: relative;
  height: 140px;
  background: radial-gradient(circle at center, rgba(255, 255, 255, 0.05), rgba(0, 0, 0, 0.5)),
    linear-gradient(120deg, rgb(133, 94, 94), rgb(177, 113, 118));
  display: flex;
  align-items: flex-end;
  border-top-left-radius: 12px;
  border-top-right-radius: 12px;
`;

export const CardHeaderOverlay = styled.div`
  backdrop-filter: blur(4px);
  background-color: rgba(0, 0, 0, 0.3);
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px;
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
  background-color: rgba(255, 255, 255, 0.4);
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
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const CardNameTitle = styled.h3`
  font-size: 18px;
  color: #fff;
  margin: 0;
`;

export const MoreButton = styled.button`
  background: transparent;
  border: none;
  cursor: pointer;
`;

export const CardInfo = styled.div`
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const Description = styled.p`
  font-size: 14px;
  color: #444;
  margin: 0;
  line-height: 1.4;
`;

export const InfoRowsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const InfoRow = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
`;

export const InfoText = styled.span`
  font-size: 13px;
  color: #555;
`;

export const MembersContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
`;

export const MembersText = styled.span`
  font-size: 13px;
  color: #555;
`;

export const EditButton = styled.button`
  margin-top: 8px;
  align-self: flex-start;
  display: flex;
  align-items: center;
  gap: 6px;
  background-color: #c62828;
  color: #fff;
  padding: 8px 14px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  transition: background-color 0.2s ease, transform 0.2s ease;

  &:hover {
    background-color: #7e0909;
    transform: scale(1.03);
  }
`;
