import { motion } from 'framer-motion';
import styles from './CTABackground.module.scss';
import DiamondCanvas from '../DiamondCanvas/DiamondCanvas';

// Delay do glowTop: deve ser posterior à animação de slide-in do backgroundSlide
// (0.8s) + tempo suficiente para o typing começar a chamar atenção (~1.4s total)
const GLOW_TOP_DELAY = 1.6;

const CTABackground = () => {
  return (
    <div className={styles.background} aria-hidden="true">
      {/* Camada 1: pattern de losangos esférico via Canvas */}
      <DiamondCanvas className={styles.diamondCanvas} />

      {/* Camada 2: glow radial central */}
      <div className={styles.radialGlow} />

      {/* Camada 3: glowTop via Framer Motion com delay controlado */}
      <motion.div
        className={styles.glowTop}
        initial={{ opacity: 0, scale: 0.88 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          delay:    GLOW_TOP_DELAY,
          duration: 1.6,
          ease:     'easeOut',
        }}
      />
    </div>
  );
};

export default CTABackground;