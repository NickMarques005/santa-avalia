import media from '@/shared/styles/styled/media';
import styled from 'styled-components';

export const MainContainer = styled.main`
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    min-height: 100vh;
    margin-bottom: 10rem;
`;

export const Wrapper = styled.div`
    position: absolute;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 120vh;
    min-height: 800px;
    width: 100%;
    min-width: 340px;
    overflow: hidden;
    clip-path: ellipse(120% 95% at center top);
    background: linear-gradient(0deg, #c15052, #080305);
`;

export const ContentContainer = styled.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    padding-top: 10rem;
    width: 100%;
    align-items: center;
    justify-content: center;

    ${media.tablet`
        padding-top: 6rem;
    `}

    ${media.mobile`
        padding-top: 4rem;
    `}
`;

export const PendingEventsCard = styled.div`
    display: flex;
    flex-direction: column;
    width: 80%;
    max-width: 1000px;
    padding: 4rem;
    border-radius: 15px;
    background: linear-gradient(0deg, rgba(255, 255, 255, 0.838), white);
    min-height: 70vh;
    z-index: 3;
    box-shadow: rgba(208, 186, 186, 0.191) 0px 10px 15px;
    margin-bottom: 12vh;
    
    ${media.laptop`
        width: 95%;
    `}

    ${media.tablet`
        padding: 3rem;
    `}

    ${media.mobile`
        margin-top: 3rem;
        padding: 1rem;
        width: 100%;
        background: linear-gradient(0deg, rgba(255, 255, 255, 0.92),rgba(255, 255, 255, 0.17));
        margin-bottom: 5vh;
    `}
`;

export const TitleContainer = styled.div`
    width: 100%;
    max-width: 1000px;
    margin-bottom: 10px;

    h2 {
        font-size: clamp(1.4rem, 2vw + 0.5rem, 1.8rem);
        color: #685454;
        text-align: center;

        ${media.mobile`
            color: white;
        `}
    }

    ${media.mobile`
        padding-inline: 1.5rem;
        margin-bottom: 0px;
        margin-block: 1rem;
    `}

`;

export const CompletedEventsTitleContainer = styled.div`
    width: 100%;
    max-width: 1000px;
    margin-bottom: 15px;
    display: flex;
    justify-content: center;

    h2 {
        font-size: clamp(1.3rem, 2vw + 0.3rem, 1.8rem);
        color: #685454;
        text-align: center;
    }

    ${media.mobile`
        padding-inline: 1.5rem;
        margin-bottom: 0px;
        margin-block: 1rem;
    `}
`;

export const EventCompletedContainer = styled.div`
    width: 100%;
    background-color: rgba(255, 255, 255, 0.9);
    box-shadow: rgba(208, 186, 186, 0.191) 0px 10px 20px;
    z-index: 3;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding-block: 2rem;

    ${media.mobile`
        padding-block: 1.5rem;
    `}

`;
