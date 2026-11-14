import React from "react";
import { NavLink } from "react-router-dom";
import BasePopover from "../BasePopover";
import { AccountMenuPopoverProps } from "./types";
import styles from "./AccountMenuPopover.module.scss";
import { accountPopoverOptions } from "@/shared/constants/options/menu/account/AccountPopoverMenu.options";
import { useAccountPopoverOptionsHandler } from "@/shared/hooks/options/useAccountPopoverOptionHandler";
import { FaUser } from "react-icons/fa6";
import { profileViewPath } from "@/shared/constants/paths/main/profilePaths";
import BaseDivider from "@/shared/components/primitives/divider/BaseDivider";
import clsx from "clsx";
import { LuBell, LuGlobe, LuLayers } from "react-icons/lu";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";

const AccountMenuPopover: React.FC<AccountMenuPopoverProps> = ({
  isOpen,
  onClose,
  triggerRef,
  avatarUri,
  name,
  email,
  userRole,
  username,
  style,
  placement = "bottom-end",
  onOpenNotifications,
  unreadNotifications = 0,
  onOpenExplore,
  onOpenPublic,
}) => {
  const { isMobileMediumDown } = useResponsive();
  const { handlePopoverOptionClick } = useAccountPopoverOptionsHandler({
    onPopoverClose: onClose,
  });

  const isAdmin = userRole === "administrador";
  // Mesmo breakpoint em que o UserNavigationContainer (hideMobileIcons) tira os ícones do header.
  const headerShortcuts = isMobileMediumDown
    ? [
        {
          key: "notifications",
          label: "Notificações",
          icon: LuBell,
          onSelect: onOpenNotifications,
          count: unreadNotifications,
        },
        {
          key: "explore",
          label: "Explorar",
          icon: LuLayers,
          onSelect: onOpenExplore,
          count: 0,
        },
        {
          key: "public",
          label: "Área Pública",
          icon: LuGlobe,
          onSelect: onOpenPublic,
          count: 0,
        },
      ].filter((item) => item.onSelect)
    : [];

  return (
    <BasePopover
      isOpen={isOpen}
      onClose={onClose}
      triggerRef={triggerRef}
      className={styles.popoverContainer}
      style={style}
      placement={placement}
    >
      <div className={styles.header}>
        <div className={styles.info}>
          <span className={styles.name}>{name || "Usuário"}</span>
          <span className={styles.email}>{email || "email@dominio.com"}</span>
        </div>

        <div
          className={clsx(styles.iconContainer, isAdmin && styles.customAdmin)}
        >
          {avatarUri ? (
            <img src={avatarUri} alt="Avatar" className={styles.avatar} />
          ) : (
            <FaUser size={20} style={{ borderRadius: "40%" }} />
          )}
        </div>
      </div>

      <div className={styles.content}>
        {userRole && (
          <div className={styles.roleSection}>
            <span className={styles.roleLabel}>Cargo Atual</span>
            <div className={`${styles.roleTag} ${styles[userRole]}`}>
              <h3>{userRole.charAt(0).toUpperCase() + userRole.slice(1)}</h3>
            </div>
          </div>
        )}

        <nav className={styles.optionsGroup} role="menu">
          {headerShortcuts.map(
            ({ key, label, icon: Icon, onSelect, count }) => (
              <button
                key={key}
                type="button"
                className={styles.option}
                onClick={() => {
                  onClose();
                  onSelect?.();
                }}
                role="menuitem"
                aria-label={count > 0 ? `${label}, ${count} não lidas` : label}
              >
                <div className={styles.optionIcon}>
                  <Icon size={22} color="#333" />
                </div>
                <div className={styles.optionLabel}>{label}</div>
                {count > 0 && (
                  <span className={styles.optionCount}>
                    {count > 99 ? "99+" : count}
                  </span>
                )}
              </button>
            ),
          )}
          {headerShortcuts.length > 0 && <BaseDivider margin={"0.5rem 0"} />}
          {accountPopoverOptions.map(
            ({ key, name: label, icon: Icon, path, hasDivider }) => {
              const content = (
                <>
                  <div className={styles.optionIcon}>
                    {Icon && <Icon size={22} color="#333" />}
                  </div>
                  <div className={styles.optionLabel}>{label}</div>
                </>
              );

              const element = path ? (
                key === "profile" && username ? (
                  <NavLink
                    to={profileViewPath(
                      username.startsWith("@") ? username.slice(1) : username,
                    )}
                    className={styles.option}
                    onClick={onClose}
                    role="menuitem"
                    aria-label={label}
                  >
                    {content}
                  </NavLink>
                ) : (
                  <NavLink
                    to={path}
                    className={styles.option}
                    onClick={onClose}
                    role="menuitem"
                    aria-label={label}
                  >
                    {content}
                  </NavLink>
                )
              ) : (
                <button
                  type="button"
                  className={styles.option}
                  onClick={() => handlePopoverOptionClick(key)}
                  role="menuitem"
                  aria-label={label}
                >
                  {content}
                </button>
              );

              return (
                <React.Fragment key={key}>
                  {hasDivider && <BaseDivider margin={"0.5rem 0"} />}
                  {element}
                </React.Fragment>
              );
            },
          )}
        </nav>
      </div>
    </BasePopover>
  );
};

export default AccountMenuPopover;
