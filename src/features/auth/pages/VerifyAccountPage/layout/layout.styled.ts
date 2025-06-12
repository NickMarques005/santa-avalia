import styled from "styled-components";

export const Container = styled.div`
  flex: 1;
`;

export const Wrapper = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  padding-block: 3rem;
  overflow-y: auto;
`;

export const LogoWrapper = styled.div`
  position: absolute;
  left: 2rem;
  top: 2rem;
`;

export const LoadingContainer = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const Card = styled.div`
  display: flex;
  align-self: center;
  flex-direction: column;
  justify-content: space-around;
  align-items: center;
  gap: 25px;
  width: 34rem;
  min-height: 30rem;
  background: linear-gradient(
    0deg,
    rgba(141, 42, 42, 0.4),
    rgba(221, 32, 32, 0.4)
  );
  border-radius: 8px;
  padding: 5rem;
  box-sizing: border-box;
  box-shadow: rgba(22, 21, 21, 0.2) 0px 20px 60px 2px,
    rgba(39, 52, 90, 0.3) 0px 15px 30px -15px;
`;

export const TitleContainer = styled.div`
  text-align: left;
`;

export const Title = styled.h2`
  font-size: 26px;
`;

export const SubTitle = styled.span`
  color: #dfd4d4;
  font-size: 14px;
  text-align: justify;
`;

export const Divider = styled.div`
  width: 100%;
  height: 1px;
  background-color: rgba(204, 204, 204, 0.411);
`;

export const ContentContainer = styled.div`
  width: 80%;
  display: flex;
  flex-direction: column;
  gap: 25px;
`;

export const InputWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const InputLabel = styled.span`
  font-size: 15px;
  font-weight: 600;
`;

export const ButtonGroup = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  gap: 10px;
`;
