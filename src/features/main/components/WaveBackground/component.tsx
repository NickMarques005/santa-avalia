import Wave from "react-wavify";
import { motion } from "framer-motion";
import { WaveBackgroundProps } from "./types";
import { useWaveOptions } from "./hooks/useWaveOptions";
import styles from "./WaveBackground.module.scss";

// Componente convertido para motion.section
const MotionSection = motion.section;

const WaveBackground = ({ topOffset }: WaveBackgroundProps) => {
  const { wave1, wave2, wave3 } = useWaveOptions();

  return (
    <MotionSection
      className={styles.waveBackground}
      initial={{ opacity: 0 }}
      animate={{ opacity: 0.65 }}
      transition={{ duration: 3, ease: "easeOut" }}
    >
      {/* Onda 1 - Vermelha clara */}
      <Wave
        className={styles.waveContainer}
        style={{ top: topOffset, opacity: 0.3 }}
        fill="url(#lightRedGradient)"
        options={wave1}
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
        className={styles.waveContainer}
        style={{ top: topOffset, opacity: 0.5 }}
        fill="url(#blueGradient)"
        options={wave2}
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
        className={styles.waveContainer}
        style={{ top: topOffset, opacity: 0.9 }}
        fill="url(#redGradient)"
        options={wave3}
      >
        <defs>
          <linearGradient id="redGradient" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#971E1E" />
            <stop offset="100%" stopColor="#8F67AE" />
          </linearGradient>
        </defs>
      </Wave>
    </MotionSection>
  );
};

export default WaveBackground;
