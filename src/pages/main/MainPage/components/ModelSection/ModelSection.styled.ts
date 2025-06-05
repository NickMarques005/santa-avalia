import styled from 'styled-components';

export const Section = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    flex: 1;
    z-index: 0;
    position: relative;
    width: 100%;
    height: 100%;
    overflow: hidden;
`;

export const Container = styled.div`
    position: relative;
    width: 100%;
    height: 100%;
`;

export const Image = styled.img`
    width: 100%;
    height: 100%;
    object-fit: contain;
`;
