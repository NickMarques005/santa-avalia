import Wave from 'react-wavify';
import * as Styled from './WaveBackground.styled';
import { WaveBackgroundProps } from './types';
import { useWaveOptions } from './hooks/useWaveOptions';

const WaveBackground = ({ topOffset }: WaveBackgroundProps) => {

    const { wave1, wave2, wave3 } = useWaveOptions();

    return (
        <Styled.WaveBackground>
            {/* Onda 1 - Vermelha clara */}
            <Styled.StyledWave
                as={Wave}
                style={{ top: topOffset }}
                fill="url(#lightRedGradient)"
                options={wave1}
                opacity={0.3}
            >
                <defs>
                    <linearGradient id="lightRedGradient" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#FBA5A5" />
                        <stop offset="100%" stopColor="#FBD4D4" />
                    </linearGradient>
                </defs>
            </Styled.StyledWave>

            {/* Onda 2 - Azul clara */}
            <Styled.StyledWave
                as={Wave}
                style={{ top: topOffset }}
                fill="url(#blueGradient)"
                options={wave2}
                opacity={0.5}
            >
                <defs>
                    <linearGradient id="blueGradient" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#9AC8F7" />
                        <stop offset="100%" stopColor="#6678EA" />
                    </linearGradient>
                </defs>
            </Styled.StyledWave>

            {/* Onda 3 - Vermelha escura */}
            <Styled.StyledWave
                as={Wave}
                style={{ top: topOffset }}
                fill="url(#redGradient)"
                options={wave3}
                opacity={0.9}
            >
                <defs>
                    <linearGradient id="redGradient" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#971E1E" />
                        <stop offset="100%" stopColor="#8F67AE" />
                    </linearGradient>
                </defs>
            </Styled.StyledWave>
        </Styled.WaveBackground>
    );
};

export default WaveBackground;
