import images from "@/shared/utils/ui/images/images";
import styles from "./CTASection.module.scss";
import { CTASectionProps } from "./types";
import { AnimatePresence, motion, useInView } from "framer-motion";
import CTABackground from "./components/CTABackground/CTABackground";
import EventMarquee from "./components/EventMarquee";
import CtaWaterSurface from "./components/CtaWaterSurface";
import { useCTAAnimation } from "./hooks/useCTAAnimation";
import {
  buttonVariants,
  imageVariants,
  sectionVariants,
} from "./constants/ctaAnimations";

const MASCOT_SRC = images.main_images.illustration.main_page_cta_illustration;

const CTASection = ({ handleStartApp, tuning }: CTASectionProps) => {
  const {
    sectionRef,
    typedText,
    pulseKey,
    controls,
    outlineControls,
    triggerPulse,
  } = useCTAAnimation();

  // Fora da tela o marquee para
  const isOnScreen = useInView(sectionRef);
  const isFrozen = tuning?.frozenTime !== undefined;

  return (
    <motion.section
      ref={sectionRef}
      className={styles.container}
      initial="hidden"
      animate={controls}
      variants={sectionVariants}
      data-inview={isOnScreen}
      data-frozen={isFrozen}
    >
      {/* L0 a L3: profundidade e bolhas */}
      <CTABackground />

      {/* Superfície do mar: fora da rampa de máscara do fundo; sangra acima
          da section (por baixo dos Resultados, que têm z-index maior) */}
      <CtaWaterSurface tuning={tuning?.water} layout={tuning?.waterLayout} frozenTime={tuning?.frozenTime} />

      {/* Pulse no hover do botão — fica no background para não interferir
          com os textos nem criar stacking context acima deles */}
      <div className={styles.pulseLayer} aria-hidden="true">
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
      </div>

      {/* L4: fileiras de eventos */}
      <EventMarquee onStart={handleStartApp} />

      {/* Véu escuro atrás do título (contraste sobre os cards) */}
      <div className={styles.veil} aria-hidden="true" />

      {/* Luz vermelha atrás do mascote */}
      <div className={styles.glow} aria-hidden="true" />

      {/* L5: mascote flutuando */}
      <motion.div className={styles.mascot} variants={imageVariants}>
        <div className={styles.mascotFloat}>
          <img
            src={MASCOT_SRC}
            alt="Ilustração Santa Avalia"
            className={styles.image}
            width={1726}
            height={1814}
            loading="lazy"
            decoding="async"
          />
        </div>
      </motion.div>

      {/* L6: título e botão */}
      <div className={styles.wrapper}>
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
          whileHover={{ scale: 1.04, transition: { type: "spring", stiffness: 260, damping: 20 } }}
          whileTap={{ scale: 0.98 }}
        >
          Começar Agora
        </motion.button>
      </div>
    </motion.section>
  );
};

export default CTASection;
