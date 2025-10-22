import { useEffect, useState } from 'react';
import { ScrollToTopButtonProps } from './types';
import styles from './ScrollToTopButton.module.scss';
import { FaChevronUp } from 'react-icons/fa';
import clsx from 'clsx';
import { motion, AnimatePresence } from 'framer-motion';

const ScrollToTopButton = ({
  variant = 'default',
  threshold = 450,
}: ScrollToTopButtonProps) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > threshold);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [threshold]);

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className={styles.buttonWrapper}
          onClick={handleClick}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 30 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        >
          <button
            className={clsx(styles.button, {
              [styles.default]: variant === 'default',
              [styles.outline]: variant === 'outline',
            })}
            aria-label="Voltar ao topo"
          >
            <FaChevronUp />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ScrollToTopButton;
