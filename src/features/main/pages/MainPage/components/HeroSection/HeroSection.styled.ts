import media from '@/shared/styles/styled/media';
import styled from 'styled-components';

export const Container = styled.section`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    position: relative;
    box-sizing: border-box;
    width: 100%;
    z-index: 2;

    ${media.laptop`
        top: 4rem;
    `}
`;

export const SectionWrapper = styled.div`
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;

    ${media.laptop`
        text-align: flex-start;
        align-items: center;
        width: 80%;
        max-width: 800px;
    `}
    
    ${media.tablet`
        width: 100%;
    `}
`;
