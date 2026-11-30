import React from "react";
import styles from "./MobileAdminHeader.module.scss";
import { MobileAdminHeaderProps } from "./types";
import {
  useHeaderComponentSize,
  getSizeInPixels,
} from "@/shared/hooks/ui/useHeaderComponentSize";
import UserNavigationContainer from "../../../../../shared/components/navigation/UserNavigationContainer";
import GlobalSearchButton from "@/features/search/components/GlobalSearchButton";
import WrapperLogoApp from "../../../../../shared/components/primitives/logo/WrapperLogoApp";
import { adminHeaderToggleItems } from "@/shared/constants/controls/toggle/admin-header.toggles";
import { LuMenu } from "react-icons/lu";
import useFloatingObstacle from "@/shared/hooks/ui/drag/useFloatingObstacle";

const MobileAdminHeader: React.FC<MobileAdminHeaderProps> = ({
  onMenuToggle,
  menuTriggerRef,
  togglesState,
  accountData,
  headerBadges,
}) => {
  const headerSizes = useHeaderComponentSize("mobile");

  // Widgets flutuantes (DraggableFloating) desviam deste elemento.
  const obstacleRef = useFloatingObstacle();

  return (
    <div ref={obstacleRef} className={"header-fixed-wrapper"}>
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
              <LuMenu
                size={getSizeInPixels(headerSizes.iconButton) - 20}
              />
            </button>
            <WrapperLogoApp
              variant={"filled-admin"}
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
              scheme={"neutral"}
              headerType="mobile"
              toggleItems={adminHeaderToggleItems}
              togglesState={togglesState}
              accountData={accountData}
              toggleBadges={headerBadges}
              hideMobileIcons={true}
              useCompact={true}
              isAdmin={true}
            />
          </div>
        </div>
      </header>
    </div>
  );
};

export default MobileAdminHeader;
