import React from "react";
import styles from "./MobileUserNavigationContainer.module.scss";
import IconToggleButton from "@/shared/components/toggle/button/IconToggleButton";
import { MobileUserNavigationContainerProps } from "./types";
import MobileUserNavigationToggle from "../MobileUserNavigationToggle";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { useHeaderComponentSize } from "@/shared/hooks/ui/useHeaderComponentSize";

const MobileUserNavigationContainer: React.FC<MobileUserNavigationContainerProps> = ({
  userName,
  accountImageUri,
  onChatToggle,
  isChatOpen,
  chatTriggerRef,
  onNotificationsToggle,
  isNotificationsOpen,
  notificationsTriggerRef,
  onAccountToggle,
  isAccountOpen,
  accountTriggerRef,
}) => {
  const { isMobileMediumDown } = useResponsive();
  const headerSizes = useHeaderComponentSize("mobile");

  return (
    <div
      className={styles.container}
      role="toolbar"
      aria-label="Controles do usuário"
    >
      {!isMobileMediumDown && (
        <>
          <IconToggleButton
            ref={chatTriggerRef as React.RefObject<HTMLButtonElement>}
            icon="BiMessageDetail"
            ariaLabel="Chat"
            active={isChatOpen}
            onClick={onChatToggle}
            badge={null}
            color="#dbdbdb"
            hoverColor="#fff"
            activeColor="#fff"
            badgeColor="#d62121ff"
            variant="ghost"
            size={headerSizes.iconButton}
          />

          <IconToggleButton
            ref={notificationsTriggerRef as React.RefObject<HTMLButtonElement>}
            icon="BiBell"
            ariaLabel="Notificações"
            active={isNotificationsOpen}
            onClick={onNotificationsToggle}
            badge={12}
            color="#dbdbdb"
            hoverColor="#ffffff"
            activeColor="#fff"
            badgeColor="#d62121ff"
            variant="ghost"
            size={headerSizes.iconButton}
          />
        </>
      )}

      <div className={styles.profile}>
        <MobileUserNavigationToggle
          userName={userName ?? "Usuário"}
          accountImageUri={accountImageUri ?? undefined}
          triggerRef={accountTriggerRef}
          isOpen={isAccountOpen}
          onToggle={onAccountToggle}
        />
      </div>
    </div>
  );
};

export default MobileUserNavigationContainer;