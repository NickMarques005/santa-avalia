import React from "react";
import styles from "./MobileAppHeader.module.scss";
import { MobileAppHeaderProps } from "./types";
import BaseIcon from "../../icon/BaseIcon";
import { useHeaderComponentSize, getSizeInPixels } from "@/shared/hooks/ui/useHeaderComponentSize";
import UserNavigationContainer from "../../navigation/UserNavigationContainer";
import WrapperLogoApp from "../../logo/WrapperLogoApp";
import { useMainNavigation } from "@/shared/hooks/navigation/nav-types/useMainNavigation";
import { appHeaderToggleItems } from "@/shared/constants/controls/toggle/app-header.toggles";

const MobileAppHeader: React.FC<MobileAppHeaderProps> = ({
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
              toggleItems={appHeaderToggleItems}
              togglesState={togglesState}
              accountData={accountData}
              toggleBadges={headerBadges}
              hideMobileIcons={true}
              useCompact={true}
            />
          </div>
        </div>
      </header>
    </div>
  );
};

export default MobileAppHeader;