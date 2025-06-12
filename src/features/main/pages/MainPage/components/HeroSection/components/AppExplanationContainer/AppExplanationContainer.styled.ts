import media from '@/shared/styles/styled/media';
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

    ${media.desktop`font-size: 2.8rem; line-height: 3.4rem;`}
    ${media.laptop`font-size: 2.4rem; line-height: 3rem;`}
    ${media.tablet`font-size: 1.8rem; line-height: 2rem;`}
    ${media.mobile`font-size: 1.6rem; line-height: 2.4rem;`}
`;

export const Subtitle = styled.h3`
    color: #f0d3d3;
    font-weight: 500;
    letter-spacing: 1px;
    font-size: 1.2rem;

    ${media.desktop`font-size: 1.1rem;`}
    ${media.laptop`font-size: 1rem;`}
    ${media.tablet`font-size: 0.95rem;`}
    ${media.mobile`font-size: 0.92rem;`}
`;
