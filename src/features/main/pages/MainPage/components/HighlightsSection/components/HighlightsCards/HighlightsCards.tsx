import { motion } from 'framer-motion';
import styles from './HighlightsCards.module.scss';
import { HIGHLIGHT_CARD_ITEMS } from '../../constants/highlightItemCards';
import {
  cardEntryVariants,
  cardHoverVariants,
  videoOverlayVariants,
  imageVariants,
  underlineVariants,
} from '../../constants/highlightCardAnimations';
import { useHighlightCard } from '../../hooks/useHighlightCard';
import type { HighlightCardItem } from '../../constants/highlightItemCards';

const HighlightCard = ({
  card,
  index,
}: {
  card: HighlightCardItem;
  index: number;
}) => {
  const { hovered, videoRef, handleMouseEnter, handleMouseLeave } =
    useHighlightCard();

  return (
    <motion.div
      className={styles.card}
      custom={index}
      variants={cardEntryVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <motion.div
        className={styles.cardInner}
        variants={cardHoverVariants}
        initial="rest"
        animate={hovered ? 'hover' : 'rest'}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <motion.div
          className={styles.videoBackgroundContainer}
          variants={videoOverlayVariants}
          initial="rest"
          animate={hovered ? 'hover' : 'rest'}
        >
          <video
            ref={videoRef}
            className={styles.video}
            loop
            muted
            playsInline
            preload="auto"
          >
            <source src={card.video} type="video/webm" />
          </video>
          <div className={styles.videoOverlayGradient} />
        </motion.div>

        <div className={styles.contentContainer}>
          <div className={styles.iconWrapper}>{card.icon}</div>
          <div className={styles.titleTextContainer}>
            <h3>{card.title}</h3>
            <p>{card.text}</p>
          </div>
        </div>

        <div className={styles.imageWrapper}>
          <motion.img
            src={card.image}
            alt={card.title}
            className={styles.image}
            draggable={false}
            variants={imageVariants}
            initial="rest"
            animate={hovered ? 'hover' : 'rest'}
          />
        </div>

        <motion.div
          className={styles.underline}
          variants={underlineVariants}
          initial="rest"
          animate={hovered ? 'hover' : 'rest'}
        />
      </motion.div>
    </motion.div>
  );
};

const HighlightsCards = () => (
  <div className={styles.grid}>
    {HIGHLIGHT_CARD_ITEMS.map((card, i) => (
      <HighlightCard key={card.title} card={card} index={i} />
    ))}
  </div>
);

export default HighlightsCards;