import styled from 'styled-components';

export const PreviewContainer = styled.div`
  display: flex;
  gap: 6px;
  align-items: center;
  padding: 8px;
  background-color: #c62828;
  color: white;
  border-radius: 6px;
  font-size: 15px;
  cursor: pointer;
  z-index: 1;
`;

export const IconContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const TimeContainer = styled.div`
  font-weight: 600;
`;

export const ModalCardContainer = styled.div`
  z-index: 100;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.15);
  border-radius: 8px;
  overflow: hidden;
  background-color: white;
`;
