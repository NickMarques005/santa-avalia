import styled from "styled-components";

export const Card = styled.div`
  display: flex;
  flex-direction: column;
  background-color: white;
  border-radius: 8px;
  padding: 4px;
  box-shadow: 0 0 4px rgba(0, 0, 0, 0.2);
  font-size: 10px;
  box-sizing: border-box;
  cursor: pointer;
  width: 300px;
  height: 400px;
`;

export const CardHeader = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 170px;
  justify-content: flex-end;
  background: radial-gradient(circle at center, rgba(255, 255, 255, 0.05), rgba(0, 0, 0, 0.5)),
    linear-gradient(120deg, rgb(138, 71, 71), rgb(174, 76, 84));
  background-size: cover;
  background-position: center;
  border-top-left-radius: 12px;
  border-top-right-radius: 12px;
  overflow: hidden;
`;

export const EventImage = styled.img`
  width: 18px;
  height: 18px;
  border-radius: 50%;
  object-fit: cover;
`;

export const CardHeaderOverlay = styled.div`
  backdrop-filter: blur(6px);
  background-color: rgba(50, 50, 50, 0.45);
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16px;
  box-sizing: border-box;
  gap: 5px;
`;

export const EventIconWrapper = styled.div`
  display: flex;
  justify-content: center;
  width: 100%;
`;

export const PlaceholderIconContainer = styled.div`
  width: 35px;
  height: 35px;
  border-radius: 50%;
  background-color: #dd5e5e;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const Title = styled.span`
  font-weight: bold;
  color: white;
  font-size: 15px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const CardInfo = styled.div`
  margin-block: 10px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-inline: 2rem;
`;

export const Description = styled.p`
  color: #666;
  font-size: 14px;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  text-align: start;
`;

export const InfoRow = styled.div`
  display: flex;
  align-items: center;
  gap: 2px;
`;

export const InfoText = styled.span`
  color: #444;
  font-size: 13px;
`;
