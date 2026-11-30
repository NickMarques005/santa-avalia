import styles from './AppExplanationContainer.module.scss';
import { AppExplanationContainerProps } from './types';
import { motion } from 'framer-motion';
import { Fragment, ReactNode, useMemo } from 'react';

type ExtendedProps = AppExplanationContainerProps & {
  children?: ReactNode;
};

const splitIntoWords = (text: string): string[] => text.split(' ').filter(Boolean);

const AppExplanationContainer = ({
  title,
  highlight = '',
  subtitle,
  children,
}: ExtendedProps) => {
  // As palavras do destaque vêm depois das do título, numa linha própria
  const titleWords = useMemo(() => splitIntoWords(title), [title]);
  const words = useMemo(
    () => [...titleWords, ...splitIntoWords(highlight)],
    [titleWords, highlight],
  );
  const fullTitle = highlight ? `${title} ${highlight}` : title;

  const WORD_STAGGER = 0.15;
  const WORD_DURATION = 1.4;
  const subtitleDelay = words.length * WORD_STAGGER + 0.18;

  return (
    <div className={styles.container}>
      <h1 className={styles.title} aria-label={fullTitle}>
        {words.map((word, i) => {
          const applyGradient = i >= titleWords.length;
          const startsHighlight = i === titleWords.length;

          return (
            <Fragment key={i}>
              {startsHighlight && <span className={styles.lineBreak} aria-hidden />}
              <span className={styles.wordWrapper} aria-hidden>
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
            </Fragment>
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