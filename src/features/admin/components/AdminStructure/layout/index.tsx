import React, { Suspense, useCallback, useMemo, useRef, useState } from "react";
import { Outlet } from "react-router-dom";
import clsx from "clsx";
import styles from "./AdminLayout.module.scss";
import MobileAdminSidebar from "@/features/admin/components/MobileAdminSidebar";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import AccountMenuPopover from "@/shared/components/overlay/popover/AccountMenuPopover";
import { useFallbackAnchorRef } from "@/shared/hooks/ui/popover/useFallbackAnchorRef";
import AppMenuPopover from "@/shared/components/overlay/popover/AppMenuPopover";
import useScrollbarWidth from "@/shared/hooks/ui/scroll/useScrollbarWidth";
import {
  adminSidebarOptions,
  adminSidebarToolsOptions,
} from "@/features/admin/constants/AdminSidebar.options";
import {
  AdminLayoutContext,
  DEFAULT_ADMIN_LAYOUT_CONFIG,
} from "@/features/admin/types/admin-layout.types";
import { useAdminSidebar } from "@/features/admin/contexts/AdminSidebarContext";
import useAdminToggleBehavior from "../hooks/useAdminToggleBehavior";
import AdminSidebar from "@/features/admin/components/AdminSidebar/AdminSidebar";
import MobileAdminHeader from "@/shared/components/navigation/header/MobileAdminHeader";
import {
  AccountInfo,
  HeaderBadgesMeta,
} from "@/shared/types/components/header.types";
import useAdminSidebarOptionHandler from "@/shared/hooks/options/useAdminSidebarOptionHandler";
import ContentLoader from "@/shared/components/feedback/loader/ContentLoader";
import RouteLoadingFallback from "@/app/router/route-components/RouteLoadingFallback";
import NotificationController from "@/features/notifications/controller/NotificationController";
import { useNotifications } from "@/app/contexts/global/app/notifications/NotificationsContext/useNotifications";

const AdminLayout: React.FC = () => {
  const { user } = useUser();
  const { unreadCount } = useNotifications();
  const { isTabletDown } = useResponsive();
  const { adminLocation } = useAdminSidebar();
  const layoutRef = useRef<HTMLDivElement | null>(null);
  const [layoutConfig, setLayoutConfig] = useState(DEFAULT_ADMIN_LAYOUT_CONFIG);

  const updateConfig = useCallback(
    (newConfig: Partial<typeof DEFAULT_ADMIN_LAYOUT_CONFIG>) => {
      setLayoutConfig((prev) => ({ ...prev, ...newConfig }));
    },
    [],
  );

  useScrollbarWidth({
    containerRef: layoutRef,
    cssVarName: "--default-scrollbar-width",
    throttleMs: 60,
  });

  const { toggles, handleToggleOption } = useAdminToggleBehavior();

  const menuToggle = toggles.menu;
  const accountToggle = toggles.account;
  const notificationsToggle = toggles.notifications;
  const appToggle = toggles.app;
  const appAnchorRef = useFallbackAnchorRef(
    appToggle?.triggerRef,
    accountToggle?.triggerRef,
  );

  const notificationsCount = unreadCount;

  const togglesState = useMemo(
    () => ({
      menu: toggles.menu,
      notifications: toggles.notifications,
      account: toggles.account,
      app: toggles.app,
    }),
    [toggles],
  );

  const { handleOptionClick } = useAdminSidebarOptionHandler({
    handleNotifications: () => handleToggleOption("notifications"),
    handleAccount: () => handleToggleOption("account"),
    handleAppMenu: () => handleToggleOption("app"),
  });

  const accountData = useMemo<AccountInfo>(
    () => ({
      userName: user?.name ?? null,
      accountImageUri: user?.avatar ?? null,
    }),
    [user],
  );

  const headerBadges = useMemo<HeaderBadgesMeta>(
    () => ({
      notifications: notificationsCount,
    }),
    [notificationsCount],
  );

  const layoutContext = useMemo<AdminLayoutContext>(
    () => ({ config: layoutConfig, updateConfig }),
    [layoutConfig, updateConfig],
  );

  const showAdminSidebar = !layoutConfig.hideAdminSidebar && !isTabletDown;
  const showMobileSidebar =
    !layoutConfig.hideMobileSidebar && isTabletDown && menuToggle;
  const showMobileHeader = !layoutConfig.hideMobileHeader && isTabletDown;

  return (
    <div className={styles.layoutContainer}>
      {showAdminSidebar && (
        <AdminSidebar
          menuItems={adminSidebarOptions}
          userRole={user?.role}
          handleOptionClick={handleOptionClick}
          adminLocation={adminLocation}
          user={user}
          toggles={toggles}
          toolsItems={adminSidebarToolsOptions}
        />
      )}

      {showMobileSidebar && (
        <MobileAdminSidebar
          isOpen={menuToggle.isOpen ?? false}
          onClose={menuToggle.close}
          menuItems={adminSidebarOptions}
          userRole={user?.role}
          adminLocation={adminLocation}
          width={280}
          closeOnEsc={true}
        />
      )}

      <main
        data-scroll="admin-main"
        ref={layoutRef}
        className={clsx(
          styles.adminContent,
          showMobileHeader && styles.withHeader,
          layoutConfig.customMainClassName,
        )}
      >
        {showMobileHeader && (
          <MobileAdminHeader
            onMenuToggle={() => handleToggleOption("menu")}
            menuTriggerRef={toggles.menu?.triggerRef}
            togglesState={togglesState}
            accountData={accountData}
            headerBadges={headerBadges}
          />
        )}

        <Suspense fallback={<RouteLoadingFallback><ContentLoader /></RouteLoadingFallback>}>
          <Outlet context={layoutContext} />
        </Suspense>
      </main>

      {appToggle && (
        <AppMenuPopover
          isOpen={appToggle.isOpen ?? false}
          onClose={appToggle.close}
          triggerRef={appAnchorRef}
          userRole={user?.role}
          isAdminArea
          placement={isTabletDown ? "bottom-end" : "right-start"}
        />
      )}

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
          onOpenExplore={appToggle?.open}
          placement={isTabletDown ? "bottom-end" : "right-start"}
        />
      )}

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
    </div>
  );
};

export default AdminLayout;
