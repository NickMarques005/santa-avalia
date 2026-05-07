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
  isAdmin = false
}) => {
  const headerSizes = useHeaderComponentSize(headerType);
  const { isMobileMediumDown, isTabletLargeDown } = useResponsive();
  //const config = headerToggleColorVariantConfig[variant];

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
    const badge =
      item.badge !== undefined ? item.badge : toggleBadges?.[item.key];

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
            isAdmin={isAdmin}
            mode={mode}
          />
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
    if (item.type === "icon") {
      return renderIconToggle(item);
    }
    if (item.type === "account") {
      return renderAccountToggle(item);
    }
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
