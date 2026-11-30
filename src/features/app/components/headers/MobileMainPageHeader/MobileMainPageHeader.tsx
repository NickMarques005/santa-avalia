import React from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import WrapperLogoApp from "../../../../../shared/components/primitives/logo/WrapperLogoApp";
import styles from "./MobileMainPageHeader.module.scss";
import { useMainPageHeader } from "../MainPageHeader/hooks/useMainPageHeader";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { MobileMainPageHeaderProps } from "./types";
import {
  getSizeInPixels,
  useHeaderComponentSize,
} from "@/shared/hooks/ui/useHeaderComponentSize";
import UserNavigationContainer from "../../../../../shared/components/navigation/UserNavigationContainer";
import AuthNavigationContainer from "../../../../../shared/components/navigation/AuthNavigationContainer";
import { defaultGhostHeaderToggleItems } from "@/shared/constants/controls/toggle/default-header.toggles";
import { LuMenu } from "react-icons/lu";
import useFloatingObstacle from "@/shared/hooks/ui/drag/useFloatingObstacle";
import { useScrollPast } from "@/shared/hooks/ui/scroll/useScrollPath";

// Mesmo fundo do MainPageHeader desktop: escuro + blur ao rolar.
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
  scrollContainerRef,
}) => {
  const { isMobileDown } = useResponsive();
  const { user, isVisible, handleInteraction, headerRef } = useMainPageHeader();
  const headerSizes = useHeaderComponentSize("mobile");
  const bgVisible = useScrollPast(80, scrollContainerRef);

  // Deriva o toggle do menu do mapa
  const menuToggle = togglesState?.[menuToggleKey];
  const authToggle = togglesState?.["auth"];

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
              animate={bgVisible ? BG_SCROLLED : BG_TRANSPARENT}
              transition={{ duration: 0.75, ease: [0.22, 0.9, 0.3, 1] }}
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
