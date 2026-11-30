import { motion } from 'framer-motion';
import styles from './AnimatedSeahorse.module.scss';
import { animatedSeahorseStructure } from './paths';
import { AnimatedSeahorseProps } from './types';

const { getPath, getFill } = animatedSeahorseStructure;

const parts = [
  'fin3', 'fin2', 'fin1',
  'tail5', 'tail4', 'tail3', 'tail2', 'tail1',
  'torso2', 'torso1',
  'neck2', 'neck1',
  'head',
];

// Animação de entrada individual
const partVariant = (i: number) => ({
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      delay: i * 0.1,
      duration: 0.4,
      ease: 'easeOut' as const,
    },
  },
});

// Animação contínua de nado
const swimAnimation = {
  y: [0, -12, -6, -14, -4, -10, 0],
  rotate: [0, 4, -2, 5, -3, 3, 0],
  scale: [1, 1.02, 1, 1.01, 1, 0.99, 1],
  transition: {
    duration: 6,
    repeat: Infinity,
    ease: 'easeInOut' as const,
    repeatType: 'mirror' as const,
  },
};

const finFlapVariant = {
  scale: [1, 1.1, 1],
  rotate: [0, -5, 0],
  transition: {
    duration: 1.5,
    repeat: Infinity,
    ease: 'easeInOut' as const,
    repeatType: 'mirror' as const,
  },
};

const AnimatedSeahorse = ({ size = 150 }: AnimatedSeahorseProps) => {

  const scale = size / 150;

  return (
    <div className={styles.container} style={{ width: size, height: size }}>
      <motion.svg
        width="100%"
        height="100%"
        viewBox="0 0 150 150"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={styles.seahorse}
      >
        <motion.g
          id="seahorse"
          animate={swimAnimation}
          style={{ originX: '50%', originY: '50%', scale }}
        >
          <motion.g id="body" initial="hidden" animate="visible">
            {parts.map((partId, i) => {
              const isFin = partId.startsWith('fin');

              if (isFin) {
                return (
                  <motion.g
                    key={partId}
                    initial="hidden"
                    animate="visible"
                    variants={partVariant(i)}
                  >
                    <motion.path
                      id={partId}
                      d={getPath(partId)}
                      fill={getFill(partId)}
                      animate={finFlapVariant}
                      style={{ transformOrigin: 'center', transformBox: 'fill-box' }}
                    />
                  </motion.g>
                );
              }

              return (
                <motion.path
                  key={partId}
                  id={partId}
                  d={getPath(partId)}
                  fill={getFill(partId)}
                  variants={partVariant(i)}
                  initial="hidden"
                  animate="visible"
                  style={{ transformOrigin: 'center', transformBox: 'fill-box' }}
                />
              );
            })}
          </motion.g>
        </motion.g>
      </motion.svg>
    </div>
  );
};

export default AnimatedSeahorse;
