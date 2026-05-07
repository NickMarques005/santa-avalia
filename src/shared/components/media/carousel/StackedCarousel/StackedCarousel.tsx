import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";
import styles from "./StackedCarousel.module.scss";
import type { StackedCarouselProps } from "./types";
import { useCarouselBehavior } from "./hooks/useCarouselBehavior";
import { useCarouselAnimation } from "./hooks/useCarouselAnimation";
import { FaAward } from "react-icons/fa6";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";
export default function StackedCarousel<T>({
  items,
  renderCard,
  activeIndex: controlledIndex,
  onActiveChange,
  autoPlay = false,
  autoPlayInterval = 4000,
  showArrows = true,
  showDots = true,
  cardWidth = 340,
  gap = 20,
  maxVisible = 5,
  className
}: StackedCarouselProps<T>) {
  const {
    activeIndex,
    setIsPaused,
    isDragging,
    goToPrev,
    goToNext,
    goToIndex,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    handleTouchStart,
    handleTouchMove,
    handleTouchEnd
  } = useCarouselBehavior({
    itemsLength: items.length,
    activeIndex: controlledIndex,
    onActiveChange,
    autoPlay,
    autoPlayInterval,
    cardWidth,
    infinite: true
  });
  const {
    calculateCardTransform
  } = useCarouselAnimation({
    activeIndex,
    cardWidth,
    gap,
    maxVisible,
    totalItems: items.length
  });
  if (items.length === 0) {
    return <div className={clsx(styles.carousel, className)}>
        <div className={styles.empty}>
          <FaAward size={48} color="#ccc" />
          <p>Nenhum item disponível</p>
        </div>
      </div>;
  }

  // Com loop infinito, setas sempre aparecem (desde que haja mais de 1 item)
  const canScrollLeft = items.length > 1;
  const canScrollRight = items.length > 1;

  // Máscara: com loop infinito sempre há conteúdo dos dois lados
  const maskClass = items.length > 1 ? styles.maskedBoth : "";
  return <div className={clsx(styles.carousel, className)} onMouseEnter={() => setIsPaused(true)} onMouseLeave={() => setIsPaused(false)}>
      <AnimatePresence>
        {showArrows && canScrollLeft && <motion.button key="arrow-left" initial={{
        opacity: 0,
        x: -10
      }} animate={{
        opacity: 1,
        x: 0
      }} exit={{
        opacity: 0,
        x: -10
      }} transition={{
        duration: 0.2
      }} className={clsx(styles.arrowContainer, styles.arrowLeft)} onClick={goToPrev} aria-label="Item anterior" whileHover={{
        scale: 1.08
      }} whileTap={{
        scale: 0.95
      }}>
            <LuChevronLeft size={28} color="currentColor" />
          </motion.button>}
      </AnimatePresence>

      <div className={clsx(styles.track, {
      [styles.dragging]: isDragging
    }, maskClass)} onPointerDown={handlePointerDown} onPointerMove={handlePointerMove} onPointerUp={handlePointerUp} onPointerCancel={handlePointerUp} onTouchStart={handleTouchStart} onTouchMove={handleTouchMove} onTouchEnd={handleTouchEnd}>
        <div className={styles.cardsContainer}>
          {items.map((item, index) => {
          const transform = calculateCardTransform(index);

          // Card fora da janela visível: renderiza fora da tela para que o
          // Framer Motion possa animá-lo entrando quando virar "visível"
          if (!transform) return null;

          // isActive baseado na distância circular, não no índice literal
          const isActive = transform.circularDistance === 0;
          return <motion.div key={index} className={clsx(styles.cardWrapper, {
            [styles.active]: isActive
          })} style={{
            width: cardWidth,
            zIndex: transform.zIndex
          }} initial={false} animate={{
            scale: transform.scale,
            opacity: transform.opacity,
            x: transform.x,
            y: transform.y
          }} transition={{
            type: "spring",
            stiffness: 200,
            damping: 25,
            mass: 0.8
          }} whileHover={!isActive && !isDragging ? {
            scale: transform.scale * 1.03,
            transition: {
              duration: 0.2
            }
          } : {}}>
                {!isActive && <div className={styles.cardOverlay} onClick={() => {
              if (!isDragging) goToIndex(index);
            }} />}
                {renderCard(item, index, isActive)}
              </motion.div>;
        })}
        </div>
      </div>

      <AnimatePresence>
        {showArrows && canScrollRight && <motion.button key="arrow-right" initial={{
        opacity: 0,
        x: 10
      }} animate={{
        opacity: 1,
        x: 0
      }} exit={{
        opacity: 0,
        x: 10
      }} transition={{
        duration: 0.2
      }} className={clsx(styles.arrowContainer, styles.arrowRight)} onClick={goToNext} aria-label="Próximo item" whileHover={{
        scale: 1.08
      }} whileTap={{
        scale: 0.95
      }}>
            <LuChevronRight size={28} color="currentColor" />
          </motion.button>}
      </AnimatePresence>

      {showDots && items.length > 1 && <div className={styles.dots}>
          {items.slice(0, 10).map((_, index) => <button key={index} className={clsx(styles.dot, {
        [styles.activeDot]: index === activeIndex
      })} onClick={() => goToIndex(index)} aria-label={`Ir para item ${index + 1}`} />)}
          {items.length > 10 && <span className={styles.moreIndicator}>+{items.length - 10}</span>}
        </div>}
    </div>;
}