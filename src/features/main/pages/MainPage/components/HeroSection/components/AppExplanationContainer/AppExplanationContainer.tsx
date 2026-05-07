import styles from './AppExplanationContainer.module.scss';
import { AppExplanationContainerProps } from './types';
import { motion } from 'framer-motion';
import { ReactNode, useMemo } from 'react';

type ExtendedProps = AppExplanationContainerProps & {
  children?: ReactNode;
  gradientLastWord?: boolean;
};

const splitIntoWords = (text: string): string[] => text.split(' ').filter(Boolean);

const AppExplanationContainer = ({
  title,
  subtitle,
  children,
  gradientLastWord = true,
}: ExtendedProps) => {
  const words = useMemo(() => splitIntoWords(title), [title]);

  const WORD_STAGGER = 0.15;
  const WORD_DURATION = 1.4;
  const subtitleDelay = words.length * WORD_STAGGER + 0.18;

  return (
    <div className={styles.container}>
      <h1 className={styles.title} aria-label={title}>
        {words.map((word, i) => {
          const isLast = i === words.length - 1;
          const applyGradient = gradientLastWord && isLast;

          return (
            <span key={i} className={styles.wordWrapper} aria-hidden>
              <motion.span
                className={`${styles.word} ${applyGradient ? styles.wordGradient : ''}`}
                initial={{ translateY: '110%', opacity: 0 }}
                animate={{ translateY: '0%', opacity: 1 }}
                transition={{
                  delay: i * WORD_STAGGER,
                  duration: WORD_DURATION,
                  ease: [0.22, 0.9, 0.3, 1],
                }}
              >
                {word}
              </motion.span>
            </span>
          );
        })}
      </h1>

      <motion.div
        className={styles.subtitleAndButton}
        initial={{ opacity: 0, translateY: 14 }}
        animate={{ opacity: 1, translateY: 0 }}
        transition={{
          duration: 0.9,
          ease: [0.22, 0.9, 0.3, 1],
          delay: subtitleDelay,
        }}
      >
        <p className={styles.subtitle}>{subtitle}</p>
        {children}
      </motion.div>
    </div>
  );
};

export default AppExplanationContainer;