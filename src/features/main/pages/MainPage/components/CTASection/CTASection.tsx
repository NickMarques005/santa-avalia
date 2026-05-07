import images from "@/shared/utils/ui/images/images";
import styles from "./CTASection.module.scss";
import { CTASectionProps } from "./types";
import { AnimatePresence, motion } from "framer-motion";
import CTABackground from "./components/CTABackground/CTABackground";
import { useCTAAnimation } from "./hooks/useCTAAnimation";
import {
  backgroundVariants,
  buttonVariants,
  imageVariants,
  sectionVariants,
} from "./constants/ctaAnimations";

const CTASection = ({ handleStartApp }: CTASectionProps) => {
  const {
    sectionRef,
    typedText,
    pulseKey,
    controls,
    outlineControls,
    triggerPulse,
  } = useCTAAnimation();

  return (
    <motion.section
      ref={sectionRef}
      className={styles.container}
      initial="hidden"
      animate={controls}
      variants={sectionVariants}
    >
      {/* ── Camada de background: slide-in + pattern + glows ── */}
      <motion.div
        className={styles.backgroundSlide}
        variants={backgroundVariants}
      >
        <CTABackground />

        {/* Pulse no hover do botão — fica no background para não interferir
            com os textos nem criar stacking context acima deles */}
        <AnimatePresence>
          <motion.div
            key={pulseKey}
            className={styles.pulseEffect}
            initial={{ scale: 0.3, opacity: 0.15 }}
            animate={{ scale: 8, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          />
        </AnimatePresence>
      </motion.div>

      <div className={styles.wrapper}>
        <motion.img
          src={images.main_images.illustration.main_page_cta_illustration}
          alt="Ilustração Santa Avalia"
          className={styles.image}
          variants={imageVariants}
        />

        <motion.h2
          className={styles.outlineText}
          animate={outlineControls}
          initial={{ opacity: 0, y: 0 }}
          aria-hidden="true"
        >
          {typedText}
        </motion.h2>

        <h2 className={styles.backgroundText}>
          {typedText}
          <span className={styles.cursor} aria-hidden="true">
            |
          </span>
        </h2>

        <motion.button
          className={styles.ctaButton}
          onClick={handleStartApp}
          variants={buttonVariants}
          onHoverStart={triggerPulse}
          whileHover={{
            scale: 1.04,
            borderRadius: "40px",
            boxShadow: "0 5px 60px rgba(255, 0, 0, 0.22)",
            transition: { type: "spring", stiffness: 200, damping: 18 },
          }}
          whileTap={{ scale: 0.98 }}
        >
          Começar Agora
        </motion.button>
      </div>
    </motion.section>
  );
};

export default CTASection;
