import React, { useCallback, useEffect, useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import Button from "@/shared/components/controls/toggle/button/Button";
import LocalDotPagination from "@/shared/components/navigation/pagination/LocalDotPagination";
import HeroSection from "./sections/HeroSection";
import FeatureSection from "./sections/FeatureSection";
import { useWelcomePanelNavigation } from "./hooks/useWelcomePanelNavigation";
import { getSlidesForRole } from "./constants/slides.config";
import styles from "./WelcomeUserPopup.module.scss";
import { WelcomeUserPopupProps, WelcomeSlideKey } from "./types";

const WelcomeUserPopup: React.FC<WelcomeUserPopupProps> = ({
  isOpen,
  onClose,
  onComplete,
  onMount,
  userRole,
}) => {
  const slides = useMemo(() => getSlidesForRole(userRole ?? null), [userRole]);
  const slideKeys = useMemo(
    () => slides.map((s) => s.key) as WelcomeSlideKey[],
    [slides],
  );

  const {
    currentIndex,
    isFirst,
    isLast,
    goNext,
    goBack,
    goTo,
    isNavigatingForward,
  } = useWelcomePanelNavigation(slideKeys);

  const currentSlide = slides[currentIndex];

  useEffect(() => {
    if (isOpen) onMount?.();
  }, [isOpen, onMount]);

  const handleClose = useCallback(() => onClose(), [onClose]);

  const handleNext = useCallback(() => {
    if (isLast) onComplete();
    else goNext();
  }, [isLast, goNext, onComplete]);

  return (
    <BaseFloatingPanel
      isOpen={isOpen}
      onClose={handleClose}
      size="xs"
      hasOverlay
      overlayDismissible={false}
      contentClassName={styles.panel}
    >
      {/* Área animada — troca de section */}
      <div className={styles.slideContainer}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={currentSlide.key}
            className={styles.slideWrapper}
            initial={
              isNavigatingForward
                ? { opacity: 0, x: 36 }
                : { opacity: 0, x: -36 }
            }
            animate={{ opacity: 1, x: 0 }}
            exit={
              isNavigatingForward
                ? { opacity: 0, x: -36 }
                : { opacity: 0, x: 36 }
            }
            transition={{ duration: 0.22, ease: "easeInOut" }}
          >
            {currentSlide.layout === "hero" ? (
              <HeroSection
                slide={currentSlide}
                onClose={handleClose}
                isNavigatingForward={isNavigatingForward}
              />
            ) : (
              <FeatureSection
                slide={currentSlide}
                onClose={handleClose}
                onCtaClick={onComplete}
                isNavigatingForward={isNavigatingForward}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Footer fixo */}
      <div className={styles.footer}>
        <LocalDotPagination
          total={slides.length}
          activeIndex={currentIndex}
          onDotClick={goTo}
          activeDotColor="#c73333"
        />

        <div className={styles.actions}>
          {isFirst ? (
            <Button
              variant="ghost"
              scheme="neutral"
              radius="pill"
              onClick={handleClose}
            >
              Pular
            </Button>
          ) : (
            <Button
              variant="outline"
              scheme="neutral"
              radius="pill"
              onClick={goBack}
            >
              Voltar
            </Button>
          )}

          <Button
            radius="pill"
            scheme={isLast ? "action" : "primary"}
            onClick={handleNext}
          >
            {isLast ? "Começar agora" : "Próximo"}
          </Button>
        </div>
      </div>
    </BaseFloatingPanel>
  );
};

export default WelcomeUserPopup;
