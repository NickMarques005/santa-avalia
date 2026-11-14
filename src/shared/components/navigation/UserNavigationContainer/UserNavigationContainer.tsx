import React from "react";
import styles from "./UserNavigationContainer.module.scss";
import CompactUserButton from "@/shared/components/controls/toggle/button/CompactUserButton";
import UserButton from "@/shared/components/controls/toggle/button/UserButton";
import { useHeaderComponentSize } from "@/shared/hooks/ui/useHeaderComponentSize";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { UserNavigationContainerProps } from "./types";
import {
  AccountToggleMenuItem,
  IconToggleMenuItem,
} from "@/shared/types/components/toggle.types";
import IconToggleButtonWithBadge from "../../controls/toggle/button/IconToggleButtonWithBadge";
import { FaUser } from "react-icons/fa6";
import BadgeWrapper from "@/shared/components/primitives/badge/BadgeWrapper";

const UserNavigationContainer: React.FC<UserNavigationContainerProps> = ({
  variant = "glass",
  scheme = "neutral",
  headerType = "main",
  toggleItems,
  togglesState,
  accountData,
  toggleBadges,
  hideMobileIcons = false,
  useCompact = false,
  mode = "light",
  isAdmin = false,
}) => {
  const headerSizes = useHeaderComponentSize(headerType);
  const { isMobileMediumDown, isTabletLargeDown } = useResponsive();

  const userIsRestricted =
    accountData?.userStatus === "awaiting_approval" ||
    accountData?.userStatus === "inactive";

  const iconsHidden = hideMobileIcons && isMobileMediumDown;

  // Sem o sino no header, o avatar carrega as não lidas — as notificações
  // passam a ser abertas pelo menu da conta.
  const hiddenUnread =
    iconsHidden && !userIsRestricted && togglesState.notifications
      ? toggleBadges?.notifications
      : undefined;

  const renderIconToggle = (item: IconToggleMenuItem) => {
    if (iconsHidden) return null;
    if (item.hidden) return null;

    // Esconde ícone de notificação para usuários com acesso restrito
    if (userIsRestricted && item.key === "notifications") {
      return null;
    }

    const toggleState = togglesState[item.key];
    if (!toggleState) return null;

    const badge =
      item.badge !== undefined ? item.badge : toggleBadges?.[item.key];

    const isBadgeEmpty = badge === null || badge === undefined || badge === 0;
    const showBadge = !isBadgeEmpty;

    return (
      <IconToggleButtonWithBadge
        key={item.key}
        ref={toggleState.ref}
        icon={item.icon || FaUser}
        ariaLabel={item.ariaLabel}
        active={toggleState.isOpen}
        onClick={toggleState.toggle}
        badge={badge}
        variant={variant}
        scheme={scheme}
        size={headerSizes.iconButton}
        iconSize={item.iconSize}
        showBadge={showBadge}
      />
    );
  };

  const renderAccountToggle = (item: AccountToggleMenuItem) => {
    // Para usuário restrito, usa o toggle de awaitingApproval no lugar de account
    const toggleKey = userIsRestricted ? "awaitingApproval" : item.key;
    const toggleState = togglesState[toggleKey];
    if (!toggleState) return null;

    const shouldUseCompact =
      useCompact !== undefined
        ? useCompact
        : item.useCompact !== undefined
          ? item.useCompact
          : isTabletLargeDown;

    const userName = accountData?.userName ?? "Usuário";
    const accountImageUri = accountData?.accountImageUri;

    return (
      <div key={item.key} className={styles.profile}>
        {shouldUseCompact ? (
          <BadgeWrapper badge={hiddenUnread || undefined} position="top-right">
            <CompactUserButton
              triggerRef={toggleState.ref}
              open={toggleState.isOpen}
              onToggle={toggleState.toggle}
              userName={userName}
              accountImageUri={accountImageUri ?? undefined}
              size={headerSizes.avatarSize}
              className={styles.compactBtn}
              isAdmin={isAdmin}
              mode={mode}
            />
          </BadgeWrapper>
        ) : (
          <UserButton
            triggerRef={toggleState.ref}
            open={toggleState.isOpen}
            onToggle={toggleState.toggle}
            userName={userName}
            accountImageUri={accountImageUri ?? undefined}
            isAdmin={isAdmin}
            mode={mode}
          />
        )}
      </div>
    );
  };

  const renderToggleItem = (item: (typeof toggleItems)[number]) => {
    if (item.type === "icon") return renderIconToggle(item);
    if (item.type === "account") return renderAccountToggle(item);
    return null;
  };

  return (
    <div
      className={styles.container}
      role="toolbar"
      aria-label="Controles do usuário"
    >
      {toggleItems.map(renderToggleItem)}
    </div>
  );
};

export default UserNavigationContainer;
