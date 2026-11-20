import React from "react";
import styles from "./MobileAppHeader.module.scss";
import { MobileAppHeaderProps } from "./types";
import {
  useHeaderComponentSize,
  getSizeInPixels,
} from "@/shared/hooks/ui/useHeaderComponentSize";
import UserNavigationContainer from "../../UserNavigationContainer";
import GlobalSearchButton from "@/features/search/components/GlobalSearchButton";
import WrapperLogoApp from "../../../primitives/logo/WrapperLogoApp";
import { useMainNavigation } from "@/shared/hooks/navigation/nav-types/useMainNavigation";
import { appHeaderToggleItems } from "@/shared/constants/controls/toggle/app-header.toggles";
import { LuMenu } from "react-icons/lu";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import useFloatingObstacle from "@/shared/hooks/ui/drag/useFloatingObstacle";

const MobileAppHeader: React.FC<MobileAppHeaderProps> = ({
  onMenuToggle,
  menuTriggerRef,
  togglesState,
  accountData,
  headerBadges,
}) => {
  const headerSizes = useHeaderComponentSize("mobile");
  const { navigateToMainRoot } = useMainNavigation();

  // Widgets flutuantes (DraggableFloating) desviam deste elemento.
  const obstacleRef = useFloatingObstacle();

  return (
    <div ref={obstacleRef} className={"header-fixed-wrapper"}>
      <header className={styles.header}>
        <div className={styles.headerWrapper}>
          <div className={styles.left}>
            <IconToggleButton
              ref={menuTriggerRef as React.RefObject<HTMLButtonElement>}
              icon={LuMenu}
              iconSize={getSizeInPixels(headerSizes.iconButton) - 20}
              ariaLabel="Abrir menu"
              title="Menu"
              onClick={onMenuToggle}
              variant="ghost"
              scheme="neutral"
              radius="rounded"
              style={{
                height: getSizeInPixels(headerSizes.iconButton),
                width: getSizeInPixels(headerSizes.iconButton),
              }}
            />
            <WrapperLogoApp
              navigateTo={navigateToMainRoot}
              variant={"filled-red"}
              showLabel={false}
              size={headerSizes.logo}
            />
          </div>

          <div className={styles.right}>
            <GlobalSearchButton
              variant="ghost"
              scheme="neutral"
              size={headerSizes.iconButton}
              iconSize={20}
            />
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
