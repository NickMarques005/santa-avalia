import styled from 'styled-components';

export const Container = styled.form`
    display: flex;
    flex-direction: column;
    justify-content: space-around;
    align-items: center;
    flex: 1;
    height: 100%;
    box-sizing: border-box;
    padding: 1.5rem 5%;
`;

export const TitleContainer = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
`;

export const InputsContainer = styled.div`
    display: flex;
    flex-direction: column;
    width: 100%;
    gap: 8px;
`;

export const SubmitContainer = styled.div`
    width: 100%;
    box-sizing: border-box;
`;

export const FooterContainer = styled.div`
    width: 100%;
`;
