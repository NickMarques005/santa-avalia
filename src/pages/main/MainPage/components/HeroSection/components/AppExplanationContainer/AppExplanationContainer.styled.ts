import styled from 'styled-components';

export const Container = styled.div`
    display: flex;
    width: 100%;
    flex-direction: column;
    gap: 1.4rem;
`;

export const Title = styled.h1`
    color: #ffffff;
    font-size: clamp(2.2rem, 0.961vw + 1.85962rem, 3rem);
    line-height: 3.2rem;
`;

export const Subtitle = styled.h3`
    color: #f0d3d3;
    font-weight: 500;
    letter-spacing: 1px;
    font-size: 1.2rem;
`;
