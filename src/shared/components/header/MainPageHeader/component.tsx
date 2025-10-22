import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { useMainPageHeader } from "./hooks/useMainPageHeader";
import { useMainNavigation } from "@/shared/hooks/navigation/nav-types/useMainNavigation";
import { useMainPageLinks } from "@/shared/hooks/links/useMainPageLinks";
import AuthNavigationLinks from "../../navigation/AuthNavigationLinks";

import styles from "./MainPageHeader.module.scss";
import WrapperLogoApp from "../../logo/WrapperLogoApp";
import VerticalDivider from "../../divider/VerticalDivider";
import MainNavigationLinks from "./components/MainNavigationLinks";
import { MainPageHeaderProps } from "./types";
import UserNavigationContainer from "../../navigation/UserNavigationContainer";
import { defaultGhostHeaderToggleItems } from "@/shared/constants/controls/toggle/default-header.toggles";

const containerVariants: Variants = {
  initial: { y: -8, opacity: 0, scale: 0.994 },
  animate: {
    y: 0,
    opacity: 1,
    scale: 1,
    transition: { duration: 2, ease: [0.22, 0.9, 0.3, 1] },
    animationDelay: 6,
  },
  exit: {
    y: -6,
    opacity: 0,
    scale: 0.994,
    transition: { duration: 0.28, ease: [0.33, 1, 0.68, 1] },
  },
};

const MainPageHeader: React.FC<MainPageHeaderProps> = ({
  togglesState,
  accountData,
  headerBadges,
}) => {
  const { isVisible, handleInteraction, headerRef } = useMainPageHeader();
  const { navigateToMainRoot } = useMainNavigation();
  const mainLinks = useMainPageLinks();

  const [bgVisible, setBgVisible] = useState(false);
  const tickingRef = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const threshold = Math.round(window.innerHeight * 0.15);

    const onScroll = () => {
      if (tickingRef.current) return;
      tickingRef.current = true;
      window.requestAnimationFrame(() => {
        const y = window.scrollY || window.pageYOffset || 0;
        setBgVisible(y > threshold);
        tickingRef.current = false;
      });
    };

    const initY = typeof window !== "undefined" ? window.scrollY || 0 : 0;
    setBgVisible(initY > threshold);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="header-fixed-wrapper">
          <motion.header
            className={styles.header}
            ref={headerRef as React.Ref<HTMLElement>}
            initial="initial"
            animate="animate"
            exit="exit"
            variants={containerVariants}
            onMouseEnter={handleInteraction}
            role="banner"
            style={{ transformOrigin: "center top" }}
          >
            <motion.div
              className={styles.headerBg}
              aria-hidden
              animate={{
                background: bgVisible
                  ? "linear-gradient(180deg, rgba(38, 22, 31, 1) 60%, rgba(48, 27, 36, 0.8) 100%)"
                  : "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 100%)",
                boxShadow: bgVisible
                  ? "0 6px 22px rgba(0,0,0,0.22)"
                  : "0 6px 12px rgba(11,15,20,0.03)",
              }}
              transition={{ duration: 0.8, ease: [0.22, 0.9, 0.3, 1] }}
            />

            <div className={styles.inner}>
              {/* LEFT */}
              <div className={styles.left}>
                <button
                  type="button"
                  className={styles.logoBtn}
                  aria-label="Ir para a página inicial"
                  onClick={navigateToMainRoot}
                >
                  <WrapperLogoApp size={"2.8rem"} isLink={false} />
                </button>

                <VerticalDivider height={"1rem"} />

                <div className={styles.leftLinks}>
                  <MainNavigationLinks links={mainLinks} />
                </div>
              </div>

              {/* RIGHT */}
              <div className={styles.right}>
                {accountData ? (
                  <UserNavigationContainer
                    variant="ghost"
                    headerType="main"
                    toggleItems={defaultGhostHeaderToggleItems}
                    togglesState={togglesState}
                    accountData={accountData}
                    toggleBadges={headerBadges}
                  />
                ) : (
                  <AuthNavigationLinks />
                )}
              </div>
            </div>
          </motion.header>
        </div>
      )}
    </AnimatePresence>
  );
};

export default MainPageHeader;