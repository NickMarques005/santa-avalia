import styles from './AppExplanationContainer.module.scss';
import { AppExplanationContainerProps } from './types';
import { motion } from 'framer-motion';
import { ReactNode } from 'react';

type ExtendedProps = AppExplanationContainerProps & {
  children?: ReactNode; // para passar o botão
};

const splitTextIntoLines = (text: string, maxLineLength: number): string[] => {
  const words = text.split(' ');
  const lines: string[] = [];
  let currentLine = '';

  for (const word of words) {
    if ((currentLine + word).length <= maxLineLength) {
      currentLine += (currentLine ? ' ' : '') + word;
    } else {
      lines.push(currentLine);
      currentLine = word;
    }
  }

  if (currentLine) lines.push(currentLine);
  return lines;
};

const lineRevealVariants = {
  hidden: { y: '100%' },
  visible: { y: '0%', transition: { duration: 0.6, ease: 'easeOut' } },
};

const maskVariants = {
  hidden: { x: '0%' },
  visible: { x: '100%', transition: { duration: 0.6, ease: 'easeOut' } },
};

const AppExplanationContainer = ({ title, subtitle, children }: ExtendedProps) => {
  const lines = splitTextIntoLines(title, 20);
  const delay = lines.length * 0.15 + 0.2;

  return (
    <div className={styles.container}>
      <motion.h1
        className={styles.title}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {lines.map((line, i) => (
          <motion.span
            key={i}
            className={styles.lineWrapper}
            variants={{
              visible: {
                transition: {
                  delayChildren: i * 0.15,
                },
              },
            }}
          >
            <span className={styles.lineClip}>
              <motion.span className={styles.lineText} variants={lineRevealVariants}>
                {line}
              </motion.span>
              <motion.span className={styles.lineMask} variants={maskVariants} />
            </span>
          </motion.span>
        ))}
      </motion.h1>

      <motion.div
        className={styles.subtitleAndButton}
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: 'easeOut', delay }}
      >
        <h3 className={styles.subtitle}>{subtitle}</h3>
        {children}
      </motion.div>
    </div>
  );
};

export default AppExplanationContainer;