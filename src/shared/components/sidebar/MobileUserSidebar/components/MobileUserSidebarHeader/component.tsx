import React from "react";
import { LuX } from "react-icons/lu";
import IconToggleButton from "@/shared/components/toggle/button/IconToggleButton";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import styles from "./MobileUserSidebarHeader.module.scss";
import { MobileUserSidebarHeaderProps } from "./types";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";

const MobileUserSidebarHeader: React.FC<MobileUserSidebarHeaderProps> = ({
  onClose,
  userName = "Usuário",
  username = "user",
  accountImageUri,
  variant = "dark",
  onChatToggle,
  isChatOpen,
  onNotificationsToggle,
  isNotificationsOpen,
}) => {
  const iconColor = variant === "dark" ? "#dbdbdb" : "#495057";
  const iconHoverColor = variant === "dark" ? "#ffffff" : "#212529";
  const iconActiveColor = variant === "dark" ? "#ffffff" : "#212529";

  const placeholderIconColor = variant === "dark" ? "rgba(255,255,255,0.7)" : "#6c757d";
  const { isMobileMediumDown } = useResponsive();
  return (
    <div className={styles.header}>
      <div className={styles.topBar}>
        <button
          type="button"
          className={`${styles.closeBtn} ${styles[variant]}`}
          onClick={onClose}
          aria-label="Fechar menu"
        >
          <LuX size={20} />
        </button>
      </div>

      <div className={`${styles.userContentContainer} ${styles[variant]}`}>
        <div className={`${styles.avatarContainer} ${styles[variant]}`} aria-hidden>
          {accountImageUri ? (
            <img
              src={accountImageUri}
              alt={userName ?? "Avatar"}
              className={styles.avatarImage}
            />
          ) : (
            <div className={`${styles.avatarPlaceholder} ${styles[variant]}`} aria-hidden>
              <BaseIcon
                name="FaUser"
                size={24}
                color={placeholderIconColor}
              />
            </div>
          )}
        </div>

        <div className={styles.infoContainer}>
          <div className={`${styles.name} ${styles[variant]}`} title={userName}>
            {userName}
          </div>
          <div className={`${styles.username} ${styles[variant]}`} title={`@${username}`}>
            @{username}
          </div>
        </div>
      </div>
      {
        isMobileMediumDown &&
        <div className={styles.togglesContainer} role="toolbar" aria-label="Controles de notificação e chat">
          {onNotificationsToggle && (
            <IconToggleButton
              icon="LuBell"
              iconSize={20}
              ariaLabel="Notificações"
              active={isNotificationsOpen}
              onClick={onNotificationsToggle}
              badge={null}
              color={iconColor}
              hoverColor={iconHoverColor}
              activeColor={iconActiveColor}
              variant="ghost"
            />
          )}

          {onChatToggle && (
            <IconToggleButton
              icon="LuMessageSquareText"
              iconSize={20}
              ariaLabel="Mensagens"
              active={isChatOpen}
              onClick={onChatToggle}
              badge={null}
              color={iconColor}
              hoverColor={iconHoverColor}
              activeColor={iconActiveColor}
              variant="ghost"
            />
          )}
        </div>
      }
    </div>
  );
};

export default MobileUserSidebarHeader;