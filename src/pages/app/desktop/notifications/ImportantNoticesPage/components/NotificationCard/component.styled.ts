import styled, { css } from "styled-components";

export const Card = styled.div<{ $customSpacing?: boolean }>`
  background-color: #fff;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
  display: flex;
  flex-direction: row;
  transition: all 0.2s ease;
  overflow: hidden;

  &:hover {
    background-color: #fffdfd;
    transform: scale(1.015);
  }

  ${({ $customSpacing }) =>
    $customSpacing &&
    css`
      margin-bottom: 10px;
    `}
`;

export const NotificationTypeBox = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 10rem;
  padding: 1rem;
  color: white;
  position: relative;
  border-top-left-radius: 16px;
  border-bottom-left-radius: 16px;
`;

export const TypeIconContainer = styled.div`
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.16);
  box-shadow: rgba(0, 0, 0, 0.06) 0px 10px 15px;
`;

export const IsNew = styled.div<{ $visible: boolean }>`
  position: absolute;
  top: 10px;
  left: 10px;
  width: 12px;
  height: 12px;
  background-color: white;
  border-radius: 50%;
  opacity: ${({ $visible }) => ($visible ? 1 : 0.4)};
`;

export const NotificationInfoBox = styled.div`
  display: flex;
  flex-direction: column;
  padding: 18px;
`;

export const Header = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

export const IconContainer = styled.div`
  width: 55px;
  height: 55px;
  border-radius: 50%;
  background-color: rgb(248, 248, 248);
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const HeaderText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const Title = styled.span`
  font-size: 17px;
  font-weight: 700;
  color: rgb(122, 122, 122);
`;

export const Date = styled.span`
  font-size: 12px;
  color: #888;
`;

export const ContentContainer = styled.div`
  padding: 15px;
  box-shadow: rgba(50, 50, 93, 0.1) 0px 20px 50px -10px, rgba(0, 0, 0, 0.1) 0px 15px 30px -15px;
  margin-bottom: 0.5rem;
`;

export const Message = styled.p`
  font-size: 16px;
  color: #555;
  margin: 0;
`;
