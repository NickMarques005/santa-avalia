import styled from 'styled-components';

export const WaveBackground = styled.section`
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 0;
    overflow: hidden;
    pointer-events: none;
`;

export const StyledWave = styled.div<{ opacity: number }>`
    position: absolute;
    width: 100%;
    height: 100%;
    opacity: ${({ opacity }) => opacity};
`;
