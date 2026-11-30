import React, { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { useMainPageHeader } from "./hooks/useMainPageHeader";
import { useMainNavigation } from "@/shared/hooks/navigation/nav-types/useMainNavigation";
import { useMainPageLinks } from "@/shared/hooks/links/useMainPageLinks";
import AuthNavigationLinks from "../../../../../shared/components/navigation/AuthNavigationLinks";

import styles from "./MainPageHeader.module.scss";
import WrapperLogoApp from "../../../../../shared/components/primitives/logo/WrapperLogoApp";
import VerticalDivider from "../../../../../shared/components/primitives/divider/VerticalDivider";
import MainNavigationLinks from "./components/MainNavigationLinks";
import { MainPageHeaderProps } from "./types";
import UserNavigationContainer from "../../../../../shared/components/navigation/UserNavigationContainer";
import { defaultGhostHeaderToggleItems } from "@/shared/constants/controls/toggle/default-header.toggles";
import { useScrollPast } from "@/shared/hooks/ui/scroll/useScrollPath";
import useFloatingObstacle from "@/shared/hooks/ui/drag/useFloatingObstacle";

const INACTIVITY_DELAY = 5_500;

const containerVariants: Variants = {
  initial: { opacity: 0, translateY: -10 },
  animate: {
    opacity: 1,
    translateY: 0,
    transition: { duration: 0.75, ease: [0.22, 0.9, 0.3, 1] },
  },
  exit: {
    opacity: 0,
    translateY: -6,
    transition: { duration: 0.25, ease: [0.33, 1, 0.68, 1] },
  },
};

const BG_TRANSPARENT = {
  backgroundColor: "rgba(0, 0, 0, 0)",
  backdropFilter: "blur(0px)",
  boxShadow: "0 1px 0 rgba(0,0,0,0)",
};

const BG_SCROLLED = {
  backgroundColor: "rgba(40, 22, 32, 0.88)",
  backdropFilter: "blur(14px)",
  boxShadow: "0 1px 0 rgba(255,255,255,0.07)",
};

const MainPageHeader: React.FC<MainPageHeaderProps> = ({
  togglesState,
  accountData,
  headerBadges,
  scrollContainerRef,
  leadingActions,
  compactActions,
}) => {
  const { isVisible, handleInteraction, headerRef } = useMainPageHeader();
  const { navigateToMainRoot } = useMainNavigation();
  const mainLinks = useMainPageLinks();

  const bgVisible = useScrollPast(80, scrollContainerRef);
  const [isCompact, setIsCompact] = useState(false);
  const inactivityTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [isHoveringHeader, setIsHoveringHeader] = useState(false);

  const clearTimer = useCallback(() => {
    if (inactivityTimerRef.current) {
      clearTimeout(inactivityTimerRef.current);
      inactivityTimerRef.current = null;
    }
  }, []);

  const startInactivityTimer = useCallback(() => {
    clearTimer();
    inactivityTimerRef.current = setTimeout(
      () => setIsCompact(true),
      INACTIVITY_DELAY,
    );
  }, [clearTimer]);

  const handleHeaderMouseEnter = useCallback(() => {
    handleInteraction();
    setIsHoveringHeader(true);
    clearTimer();
    setIsCompact(false);
  }, [handleInteraction, clearTimer]);

  const handleHeaderMouseLeave = useCallback(() => {
    setIsHoveringHeader(false);
  }, []);

  // Efeito para controlar o estado compacto do header
  useEffect(() => {
    if (!bgVisible) {
      clearTimer();
      setIsCompact(false);
      return;
    }

    // Mouse sobre o header → nunca compacta
    if (isHoveringHeader) {
      clearTimer();
      return;
    }

    // Inicia o timer ao entrar na zona
    startInactivityTimer();

    // Qualquer atividade do usuário reseta o timer
    const EVENTS = [
      "mousemove",
      "mousedown",
      "keydown",
      "touchstart",
      "wheel",
    ] as const;
    const onActivity = () => startInactivityTimer();

    EVENTS.forEach((ev) =>
      window.addEventListener(ev, onActivity, { passive: true }),
    );
    return () => {
      EVENTS.forEach((ev) => window.removeEventListener(ev, onActivity));
      clearTimer();
    };
  }, [bgVisible, isHoveringHeader, startInactivityTimer, clearTimer]);

  const springTransition = {
    type: "spring",
    stiffness: 90,
    damping: 20,
    mass: 1,
  } as const;

  // Widgets flutuantes (DraggableFloating) desviam deste elemento.
  const obstacleRef = useFloatingObstacle();

  return (
    <AnimatePresence>
      {isVisible && (
        <div ref={obstacleRef} className="header-fixed-wrapper">
          <motion.header
            className={styles.header}
            ref={headerRef as React.Ref<HTMLElement>}
            initial="initial"
            animate="animate"
            exit="exit"
            variants={containerVariants}
            onMouseEnter={handleHeaderMouseEnter}
            onMouseLeave={handleHeaderMouseLeave}
            role="banner"
            // Sem will-change fixo: ele vira "backdrop root" e o blur dos
            // botões glass passa a amostrar só o header, com faixas na tela.
            style={{ transformOrigin: "center top" }}
          >
            <motion.div
              className={styles.headerBg}
              aria-hidden
              animate={bgVisible && !isCompact ? BG_SCROLLED : BG_TRANSPARENT}
              transition={{ duration: 0.75, ease: [0.22, 0.9, 0.3, 1] }}
            />

            <motion.div
              className={styles.inner}
              animate={{
                justifyContent: isCompact ? "center" : "space-between",
              }}
              transition={{ duration: 0.5, ease: [0.22, 0.9, 0.3, 1] }}
            >
              <motion.button
                type="button"
                initial={{ scale: 1, boxShadow: "0 4px 15px rgba(0,0,0,0)" }}
                animate={{
                  scale: isCompact ? 1.06 : 1,
                  boxShadow: isCompact
                    ? "0 5px 18px rgba(68, 13, 13, 0.8)"
                    : "0 4px 15px rgba(0,0,0,0)",
                }}
                className={styles.logoBtn}
                aria-label="Ir para a página inicial"
                onClick={navigateToMainRoot}
                transition={springTransition}
              >
                <WrapperLogoApp
                  variant="filled-red"
                  size="2.8rem"
                  isLink={false}
                  showLabel={false}
                />
              </motion.button>

              <AnimatePresence>
                {isCompact && compactActions && (
                  <motion.div
                    key="compact-actions"
                    className={styles.compactActions}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -8 }}
                    transition={{ duration: 0.35, ease: [0.22, 0.9, 0.3, 1] }}
                  >
                    {compactActions}
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.div
                className={styles.clipWrapper}
                style={{ transformOrigin: "left center" }}
              >
                <motion.div
                  className={styles.contentRow}
                  initial={{ x: "0%", opacity: 1 }}
                  animate={{
                    x: isCompact ? "-108%" : "0%",
                    opacity: isCompact ? 0 : 1,
                  }}
                  transition={{
                    duration: 0.7,
                    ease: [0.6, 0, 0.3, 1],
                  }}
                >
                  <div className={styles.left}>
                    <VerticalDivider height="1rem" />
                    <div className={styles.leftLinks}>
                      <MainNavigationLinks links={mainLinks} />
                    </div>
                  </div>

                  <div className={styles.right}>
                    {leadingActions}
                    {accountData ? (
                      <UserNavigationContainer
                        variant={"glass"}
                        scheme={"white"}
                        headerType="main"
                        toggleItems={defaultGhostHeaderToggleItems}
                        togglesState={togglesState}
                        accountData={accountData}
                        toggleBadges={headerBadges}
                        mode={"dark"}
                      />
                    ) : (
                      <AuthNavigationLinks />
                    )}
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.header>
        </div>
      )}
    </AnimatePresence>
  );
};

export default MainPageHeader;
