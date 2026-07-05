import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LuX } from "react-icons/lu";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import styles from "./HeroSection.module.scss";
import { WelcomeHeroSlide } from "../../types";

export interface HeroSectionProps {
  slide: WelcomeHeroSlide;
  onClose: () => void;
  isNavigatingForward: boolean;
}

const HeroSection: React.FC<HeroSectionProps> = ({
  slide,
  onClose,
  isNavigatingForward,
}) => {
  return (
    <div className={styles.section}>
      {/* Image area */}
      <div
        className={styles.imageArea}
        style={{ background: slide.backgroundGradient }}
      >
        {slide.backgroundImage && (
          <img
            src={slide.backgroundImage}
            alt=""
            aria-hidden="true"
            className={styles.bgImage}
          />
        )}

        <div className={styles.imageOverlay} aria-hidden="true" />

        {/* Close */}
        <IconToggleButton
          icon={LuX}
          iconSize={18}
          ariaLabel="Fechar boas-vindas"
          onClick={onClose}
          variant="glass"
          scheme="white"
          size="sm"
          radius="circle"
          className={styles.closeButton}
        />

        {/* Title animado dentro da imagem */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={slide.key + "-title"}
            className={styles.titleBlock}
            initial={
              isNavigatingForward
                ? { opacity: 0, y: 10 }
                : { opacity: 0, y: -10 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={
              isNavigatingForward
                ? { opacity: 0, y: -10 }
                : { opacity: 0, y: 10 }
            }
            transition={{ duration: 0.2 }}
          >
            <h2 className={styles.slideTitle}>{slide.title}</h2>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Message */}
      <div className={styles.body}>
        <p className={styles.message}>{slide.message}</p>
      </div>
    </div>
  );
};

export default HeroSection;
