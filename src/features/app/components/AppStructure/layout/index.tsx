import React, { useCallback, useMemo, useRef, useState } from "react";
import { Outlet } from "react-router-dom";
import clsx from "clsx";
import styles from "./AppLayout.module.scss";
import AppSidebar from "@/features/app/components/AppSidebar";
import MobileAppSidebar from "@/features/app/components/MobileAppSidebar";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { useAppSidebarOptionHandler } from "@/shared/hooks/options/useAppSidebarOptionHandler";
import AccountMenuPopover from "@/shared/components/overlay/popover/AccountMenuPopover";
import useAppToggleBehavior from "../hooks/useAppToggleBehavior";
import {
  appSidebarOptions,
  appSidebarToolsOptions,
} from "@/features/app/constants/AppSidebar.options";
import { useAppSidebar } from "@/features/app/contexts/AppSidebarContext";
import { useFallbackAnchorRef } from "@/shared/hooks/ui/popover/useFallbackAnchorRef";
import PublicMenuPopover from "@/shared/components/overlay/popover/PublicMenuPopover";
import MobileAppHeader from "@/shared/components/navigation/header/MobileAppHeader";
import useScrollbarWidth from "@/shared/hooks/ui/scroll/useScrollbarWidth";
import {
  AccountInfo,
  HeaderBadgesMeta,
} from "@/shared/types/components/header.types";
import { TogglesMap } from "@/shared/types/components/toggle.types";
import {
  AppLayoutConfig,
  AppLayoutContext,
  DEFAULT_APP_LAYOUT_CONFIG,
} from "@/features/app/types/app-layout.types";
import { useNotifications } from "@/app/contexts/global/app/notifications/NotificationsContext";
import NotificationController from "@/features/notifications/controller/NotificationController";

const AppLayout: React.FC = () => {
  const { user } = useUser();
  const { isTabletDown } = useResponsive();
  const { appLocation } = useAppSidebar();
  const layoutRef = useRef<HTMLDivElement | null>(null);
  const [layoutConfig, setLayoutConfig] = useState<AppLayoutConfig>(
    DEFAULT_APP_LAYOUT_CONFIG,
  );
  const { unreadCount } = useNotifications();

  const updateConfig = useCallback((newConfig: Partial<AppLayoutConfig>) => {
    setLayoutConfig((prev) => ({ ...prev, ...newConfig }));
  }, []);

  useScrollbarWidth({
    containerRef: layoutRef,
    cssVarName: "--default-scrollbar-width",
    throttleMs: 60,
  });

  const { toggles, handleToggleOption, open } = useAppToggleBehavior();
  // Páginas que trocam o header mobile por um próprio (ex.: edit event) abrem a sidebar por aqui.
  const openMobileMenu = useCallback(() => open("menu"), [open]);

  const { handleOptionClick } = useAppSidebarOptionHandler({
    handleNotifications: () => handleToggleOption("notifications"),
    handleAccount: () => handleToggleOption("account"),
    handlePublicMenu: () => handleToggleOption("public"),
  });

  // Extrair toggles individuais
  const accountToggle = toggles["account"];
  const notificationsToggle = toggles["notifications"];
  const publicToggle = toggles["public"];
  const publicAnchorRef = useFallbackAnchorRef(
    publicToggle?.triggerRef,
    accountToggle?.triggerRef,
  );
  const menuToggle = toggles["menu"];

  // Contadores
  const notificationsCount = unreadCount;

  // Memoizar togglesState para o header
  const togglesState = useMemo<TogglesMap>(
    () => ({
      menu: toggles["menu"],
      notifications: toggles["notifications"],
      account: toggles["account"],
      public: toggles["public"],
    }),
    [
      toggles.menu,
      toggles.notifications,
      toggles.account,
      toggles.public,
    ],
  );

  // Memoizar accountData
  const accountData = useMemo<AccountInfo>(
    () => ({
      userName: user?.name ?? null,
      accountImageUri: user?.avatar ?? null,
    }),
    [user?.name, user?.avatar],
  );

  // Memoizar headerBadges
  const headerBadges = useMemo<HeaderBadgesMeta>(
    () => ({
      notifications: notificationsCount,
    }),
    [notificationsCount],
  );

  const layoutContext = useMemo<AppLayoutContext>(
    () => ({
      config: layoutConfig,
      updateConfig,
      openMobileMenu,
    }),
    [layoutConfig, updateConfig, openMobileMenu],
  );

  const showDesktopSidebar = !layoutConfig.hideDesktopSidebar && !isTabletDown;
  const showMobileSidebar =
    !layoutConfig.hideMobileSidebar && isTabletDown && menuToggle;
  const showMobileHeader = !layoutConfig.hideMobileHeader && isTabletDown;

  return (
    <div className={styles.layoutContainer}>
      <>
        {/* Desktop Sidebar */}
        {showDesktopSidebar && (
          <AppSidebar
            menuItems={appSidebarOptions}
            userRole={user?.role}
            handleOptionClick={handleOptionClick}
            appLocation={appLocation}
            user={user}
            toggles={toggles}
            toolsItems={appSidebarToolsOptions}
          />
        )}

        {/* Mobile Sidebar */}
        {showMobileSidebar && (
          <MobileAppSidebar
            isOpen={menuToggle.isOpen ?? false}
            onClose={menuToggle.close}
            menuItems={appSidebarOptions}
            userRole={user?.role}
            appLocation={appLocation}
            width={260}
            closeOnEsc={true}
          />
        )}
      </>

      {/* Main Content */}
      <main
        data-scroll="app-main"
        ref={layoutRef}
        className={clsx(
          styles.appContent,
          showMobileHeader && styles.withHeader,
          layoutConfig.customMainClassName,
        )}
      >
        {/* Mobile Header - só renderiza se não estiver oculto */}
        {showMobileHeader && (
          <MobileAppHeader
            onMenuToggle={() => handleToggleOption("menu")}
            menuTriggerRef={toggles["menu"]?.triggerRef}
            togglesState={togglesState}
            accountData={accountData}
            headerBadges={headerBadges}
          />
        )}

        {/* Passa o contexto para as rotas filhas */}
        <Outlet context={layoutContext} />
      </main>

      <>
        {/* Public Menu Popover */}
        {publicToggle && (
          <PublicMenuPopover
            isOpen={publicToggle.isOpen ?? false}
            onClose={publicToggle.close}
            triggerRef={publicAnchorRef}
            userRole={user?.role}
            placement={isTabletDown ? "bottom-end" : "right-start"}
          />
        )}

        {/* Account Menu Popover */}
        {user && accountToggle && (
          <AccountMenuPopover
            isOpen={accountToggle.isOpen}
            onClose={accountToggle.close}
            triggerRef={accountToggle.triggerRef}
            name={user.name}
            email={user.email}
            avatarUri={user.avatar}
            userRole={user.role}
            username={user.username}
            onOpenNotifications={notificationsToggle?.open}
            unreadNotifications={unreadCount}
            onOpenPublic={publicToggle?.open}
            placement={isTabletDown ? "bottom-end" : "right-start"}
          />
        )}

        {/* Notifications Popover */}
        {notificationsToggle && (
          <NotificationController
            isOpen={notificationsToggle.isOpen ?? false}
            onClose={notificationsToggle.close}
            triggerRef={notificationsToggle.triggerRef}
            fallbackTriggerRef={accountToggle?.triggerRef}
            placement={isTabletDown ? "bottom-end" : "right-start"}
            style={{ height: "100vh" }}
          />
        )}
      </>
    </div>
  );
};

export default AppLayout;
