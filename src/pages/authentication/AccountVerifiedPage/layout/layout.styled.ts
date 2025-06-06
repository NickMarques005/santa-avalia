import styled from "styled-components";

export const Container = styled.div`
  flex: 1;
`;

export const Wrapper = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const Card = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  align-items: center;
  gap: 15px;
  width: 34rem;
  height: 35rem;
  background-color: #faf5f5;
  border-radius: 15px;
  padding: 5rem;
  box-sizing: border-box;
`;

export const ExplanationContainer = styled.div`
  width: 85%;
  align-self: center;
`;

export const ButtonContainer = styled.div`
  width: 100%;
`;
