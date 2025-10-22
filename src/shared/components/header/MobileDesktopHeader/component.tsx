import React from "react";
import styles from "./MobileDesktopHeader.module.scss";
import { MobileDesktopHeaderProps } from "./types";
import BaseIcon from "../../icon/BaseIcon";
import { useHeaderComponentSize, getSizeInPixels } from "@/shared/hooks/ui/useHeaderComponentSize";
import UserNavigationContainer from "../../navigation/UserNavigationContainer";
import WrapperLogoApp from "../../logo/WrapperLogoApp";
import { useMainNavigation } from "@/shared/hooks/navigation/nav-types/useMainNavigation";
import { desktopPageHeaderToggleItems } from "@/shared/constants/controls/toggle/desktop-header.toggles";

const MobileDesktopHeader: React.FC<MobileDesktopHeaderProps> = ({
  onMenuToggle,
  menuTriggerRef,
  togglesState,
  accountData,
  headerBadges,
}) => {
  const headerSizes = useHeaderComponentSize("mobile");
  const { hardNavigateToMainRoot } = useMainNavigation();

  return (
    <div className={"header-fixed-wrapper"}>
      <header className={styles.header}>
        <div className={styles.headerWrapper}>
          <div className={styles.left}>
            <button
              aria-label="Abrir menu"
              title="Menu"
              onClick={onMenuToggle}
              ref={menuTriggerRef as React.RefObject<HTMLButtonElement>}
              className={styles.toggleMenu}
              style={{
                height: getSizeInPixels(headerSizes.iconButton),
                width: getSizeInPixels(headerSizes.iconButton),
              }}
            >
              <BaseIcon
                name="LuMenu"
                color="#fff"
                size={getSizeInPixels(headerSizes.iconButton) - 20}
              />
            </button>
            <WrapperLogoApp
              navigateTo={hardNavigateToMainRoot}
              variant={"outline-white"}
              showLabel={false}
              size={headerSizes.logo}
            />
          </div>

          <div className={styles.right}>
            <UserNavigationContainer
              variant="ghost"
              headerType="mobile"
              toggleItems={desktopPageHeaderToggleItems}
              togglesState={togglesState}
              accountData={accountData}
              toggleBadges={headerBadges}
              useCompact={true}
            />
          </div>
        </div>
      </header>
    </div>
  );
};

export default MobileDesktopHeader;