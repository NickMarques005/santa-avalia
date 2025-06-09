import styled from "styled-components";

export const Card = styled.div`
  background-color: rgb(242, 242, 242);
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
  display: flex;
  flex-direction: column;
  transition: all 0.4s ease;
  overflow: hidden;
  min-height: 20rem;

  &:hover {
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
    transform: scale(1.02);
  }
`;

export const CardInfoWrapper = styled.div`
  background-color: white;
  display: flex;
  justify-content: space-between;
  padding: 20px;
`;

export const CardMembersContainer = styled.div`
  padding: 20px;
  display: flex;
  flex-direction: space-between;
`;

export const InfoContainer = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const ContentContainer = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
`;

export const EventTitle = styled.h3`
  font-size: 20px;
  color: rgb(73, 25, 25);
`;

export const Description = styled.p`
  font-size: 14px;
  color: #444;
`;

export const DateContainer = styled.div`
  background-color: #eeeeee;
  padding: 0.5rem 0.7rem;
  border-radius: 20px;
  display: inline-block;
  align-self: flex-start;
`;

export const DateText = styled.p`
  font-size: 13px;
  font-weight: bold;
  color: rgb(83, 73, 73);
  margin: 0;
`;

export const SeeDetailsButton = styled.button`
  align-self: flex-start;
  padding: 0.8rem 1.2rem;
  background-color: #c62828;
  color: white;
  font-size: 14px;
  border: none;
  border-radius: 45px;
  cursor: pointer;
  transition: all 0.4s ease;

  &:hover {
    background-color: #7e0909;
    transform: scale(1.04);
  }
`;

export const InfoRowsContainer = styled.div`
  display: flex;
  flex-direction: column;
`;

export const InfoRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 0.8rem;
`;

export const InfoText = styled.span`
  font-size: 14px;
  color: #444;
`;

export const EventImageContainer = styled.div`
  flex: 1;
  width: 40%;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background: radial-gradient(circle at center, rgba(255, 255, 255, 0.05), rgba(0, 0, 0, 0.5)),
              linear-gradient(120deg, rgb(138, 71, 71), rgb(174, 76, 84));
`;

export const EventImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
`;

export const PlaceholderIconContainer = styled.div`
  width: 80px;
  height: 80px;
  border-radius: 40px;
  background: radial-gradient(circle at center, rgba(2, 1, 1, 0.112), rgba(91, 45, 45, 0.9));
  display: flex;
  align-items: center;
  justify-content: center;
`;
