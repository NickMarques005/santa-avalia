import Wave from 'react-wavify';
import styles from './waveBackground.module.css';

interface WaveBackgroundProps {
    topOffset: string;
}

const WaveBackground = ({
    topOffset
}: WaveBackgroundProps) => {
    return (
        <section className={styles.waveBackground}>
            {/* Onda 1 - Vermelha clara */}
            <Wave
                className={`${styles.wave} ${styles.waveLightRed}`}
                style={{
                    top: topOffset
                }}
                fill="url(#lightRedGradient)"
                options={{
                    height: 100,
                    amplitude: 25,
                    speed: 0.15,
                    points: 5,
                }}
            >
                <defs>
                    <linearGradient id="lightRedGradient" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#FBA5A5" />
                        <stop offset="100%" stopColor="#FBD4D4" />
                    </linearGradient>
                </defs>
            </Wave>

            {/* Onda 2 - Azul clara */}
            <Wave
                className={`${styles.wave} ${styles.waveBlue}`}
                style={{
                    top: topOffset
                }}
                fill="url(#blueGradient)"
                options={{
                    height: 60,
                    amplitude: 30,
                    speed: 0.2,
                    points: 4,
                }}
            >
                <defs>
                    <linearGradient id="blueGradient" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#9AC8F7" />
                        <stop offset="100%" stopColor="#6678EA" />
                    </linearGradient>
                </defs>
            </Wave>

            {/* Onda 3 - Vermelha escura */}
            <Wave
                className={`${styles.wave} ${styles.waveDarkRed}`}
                style={{
                    top: topOffset
                }}
                fill="url(#redGradient)"
                options={{
                    height: 40,
                    amplitude: 40,
                    speed: 0.25,
                    points: 3,
                }}
            >
                <defs>
                    <linearGradient id="redGradient" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#971E1E" />
                        <stop offset="100%" stopColor="#8F67AE" />
                    </linearGradient>
                </defs>
            </Wave>
        </section>
    );
};

export default WaveBackground;
