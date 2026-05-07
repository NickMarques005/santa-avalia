import { motion } from 'framer-motion';
import styles from './PaperCard.module.scss';
import { PaperCardProps } from './types';

const PaperCard = ({
  item,
  isSelected,
  videoRef,
  videoVisible,
  onClick,
  onMouseEnter,
  style,
  className,
  animate,
  initial,
  custom,
}: PaperCardProps) => {
  return (
    <motion.div
      className={`${styles.card} ${className ?? ''}`}
      style={style}
      custom={custom}
      initial={initial}
      animate={animate}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      aria-selected={isSelected}
    >
      <motion.video
        ref={videoRef}
        className={styles.video}
        src={item.videoUrl}
        muted
        loop
        playsInline
        preload="auto"
        initial={{ opacity: 0 }}
        animate={{
          opacity: !videoVisible ? 0 : isSelected ? 1 : 0.1,
        }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      />
      <div className={styles.overlay} />
      <div
        className={styles.accentGlow}
        style={{ background: `radial-gradient(circle at 50% 80%, ${item.accent}44, transparent 70%)` }}
      />
    </motion.div>
  );
};

export default PaperCard;