import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import WrapperLogoApp from "../../../primitives/logo/WrapperLogoApp";
import styles from "./MobileMainPageHeader.module.scss";
import { useMainPageHeader } from "../MainPageHeader/hooks/useMainPageHeader";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { MobileMainPageHeaderProps } from "./types";
import {
  getSizeInPixels,
  useHeaderComponentSize,
} from "@/shared/hooks/ui/useHeaderComponentSize";
import UserNavigationContainer from "../../UserNavigationContainer";
import AuthNavigationContainer from "../../AuthNavigationContainer";
import { defaultGhostHeaderToggleItems } from "@/shared/constants/controls/toggle/default-header.toggles";
import { LuMenu } from "react-icons/lu";
import useFloatingObstacle from "@/shared/hooks/ui/drag/useFloatingObstacle";

const containerVariants: Variants = {
  initial: {
    y: -8,
    opacity: 0,
    scale: 0.994,
  },
  animate: {
    y: 0,
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.22, 0.9, 0.3, 1],
    },
  },
  exit: {
    y: -6,
    opacity: 0,
    scale: 0.994,
    transition: {
      duration: 0.28,
      ease: [0.33, 1, 0.68, 1],
    },
  },
};

const MobileMainPageHeader: React.FC<MobileMainPageHeaderProps> = ({
  togglesState,
  accountData,
  headerBadges,
  onMenuToggle,
  menuToggleKey = "menu",
  leadingActions,
}) => {
  const { isMobileDown } = useResponsive();
  const { user, isVisible, handleInteraction, headerRef } = useMainPageHeader();
  const headerSizes = useHeaderComponentSize("mobile");
  const [bgVisible, setBgVisible] = useState(false);
  const tickingRef = useRef(false);

  // Deriva o toggle do menu do mapa
  const menuToggle = togglesState?.[menuToggleKey];
  const authToggle = togglesState?.["auth"];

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
    window.addEventListener("scroll", onScroll, {
      passive: true,
    });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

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
            onTouchStart={handleInteraction}
            role="banner"
            style={{
              transformOrigin: "center top",
            }}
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
              transition={{
                duration: 0.8,
                ease: [0.22, 0.9, 0.3, 1],
              }}
            />

            <div className={styles.inner}>
              <div className={styles.left}>
                <IconToggleButton
                  ref={menuToggle?.ref}
                  icon={LuMenu}
                  ariaLabel="Menu de navegação"
                  active={menuToggle?.isOpen ?? false}
                  onClick={menuToggle?.toggle ?? onMenuToggle}
                  variant={"ghost"}
                  scheme={"white"}
                  size={"md"}
                  iconSize={getSizeInPixels(headerSizes.iconButton) - 10}
                />
                <WrapperLogoApp
                  size={headerSizes.logo}
                  showLabel={!isMobileDown}
                  isLink={true}
                  variant={"filled-red"}
                />
              </div>

              <div className={styles.right}>
                {leadingActions}
                {user ? (
                  <UserNavigationContainer
                    variant="glass"
                    scheme={"white"}
                    headerType="mobile"
                    toggleItems={defaultGhostHeaderToggleItems}
                    togglesState={togglesState}
                    accountData={accountData}
                    toggleBadges={headerBadges}
                    hideMobileIcons={true}
                    useCompact={true}
                    mode={"dark"}
                  />
                ) : (
                  <AuthNavigationContainer
                    onAuthToggle={authToggle?.toggle ?? (() => {})}
                    isAuthOpen={authToggle?.isOpen ?? false}
                    variant="ghost"
                  />
                )}
              </div>
            </div>
          </motion.header>
        </div>
      )}
    </AnimatePresence>
  );
};

export default MobileMainPageHeader;
