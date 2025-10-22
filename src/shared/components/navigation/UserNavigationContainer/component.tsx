import React from "react";
import styles from "./UserNavigationContainer.module.scss";
import IconToggleButton from "@/shared/components/toggle/button/IconToggleButton";
import CompactUserButton from "@/shared/components/toggle/button/CompactUserButton";
import UserButton from "@/shared/components/toggle/button/UserButton";
import { useHeaderComponentSize } from "@/shared/hooks/ui/useHeaderComponentSize";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { UserNavigationContainerProps } from "./types";
import { AccountToggleMenuItem, IconToggleMenuItem } from "@/shared/types/components/toggle.types";
import { headerToggleColorVariantConfig } from "@/shared/constants/component/header-toggle-variant.colors";

const UserNavigationContainer: React.FC<UserNavigationContainerProps> = ({
  variant = "default",
  headerType = "main",
  toggleItems,
  togglesState,
  accountData,
  toggleBadges,
  hideMobileIcons = false,
  useCompact = false,
}) => {
  const headerSizes = useHeaderComponentSize(headerType);
  const { isMobileMediumDown, isTabletLargeDown } = useResponsive();
  const config = headerToggleColorVariantConfig[variant];

  const renderIconToggle = (item: IconToggleMenuItem) => {
    // Esconde em mobile se hideMobileIcons estiver true
    if (hideMobileIcons && isMobileMediumDown) {
      return null;
    }

    // Verifica se o item está marcado como hidden
    if (item.hidden) {
      return null;
    }

    const toggleState = togglesState[item.key];
    if (!toggleState) return null;

    // Pega badge dinâmico se disponível
    const badge = item.badge !== undefined ? item.badge : toggleBadges?.[item.key];

    return (
      <IconToggleButton
        key={item.key}
        ref={toggleState.ref}
        icon={item.icon}
        ariaLabel={item.ariaLabel}
        active={toggleState.isOpen}
        onClick={toggleState.toggle}
        badge={badge}
        color={config.color}
        hoverColor={config.hoverColor}
        activeColor={config.activeColor}
        badgeColor={config.badgeColor}
        variant={variant}
        size={headerSizes.iconButton}
        iconSize={item.iconSize}
      />
    );
  };

  const renderAccountToggle = (item: AccountToggleMenuItem) => {
    const toggleState = togglesState[item.key];
    if (!toggleState) return null;

    // Determina se deve usar compact: usa o prop useCompact passado, depois o item.useCompact, depois breakpoint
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
          <CompactUserButton
            triggerRef={toggleState.ref}
            open={toggleState.isOpen}
            onToggle={toggleState.toggle}
            userName={userName}
            accountImageUri={accountImageUri ?? undefined}
            size={headerSizes.avatarSize}
            className={styles.compactBtn}
          />
        ) : (
          <UserButton
            triggerRef={toggleState.ref}
            open={toggleState.isOpen}
            onToggle={toggleState.toggle}
            userName={userName}
            accountImageUri={accountImageUri ?? undefined}
          />
        )}
      </div>
    );
  };

  const renderToggleItem = (item: (typeof toggleItems)[number]) => {
    if (item.type === "icon") {
      return renderIconToggle(item);
    }
    if (item.type === "account") {
      return renderAccountToggle(item);
    }
    return null;
  };

  return (
    <div className={styles.container} role="toolbar" aria-label="Controles do usuário">
      {toggleItems.map(renderToggleItem)}
    </div>
  );
};

export default UserNavigationContainer;