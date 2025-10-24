import { Outlet } from "react-router-dom";
import clsx from "clsx";
import styles from "./DesktopLayout.module.scss";
import {
  desktopSidebarOptions,
  desktopSidebarSettingsOptions,
} from "@/shared/constants/options/sidebar/DesktopSidebar.options";
import { useDesktopSidebarOptionHandler } from "@/shared/hooks/options/useDesktopSidebarOptionHandler";
import DesktopSidebar from "@/shared/components/sidebar/DesktopSidebar";
import { useDesktopSidebar } from "@/features/desktop/contexts/DesktopSidebarContext";
import { useUser } from "@/app/contexts/global/user/UserContext";

import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import AppMenuPopover from "@/shared/components/popover/AppMenuPopover";
import AccountMenuPopover from "@/shared/components/popover/AccountMenuPopover";
import UserNotificationsPopover from "@/features/notifications/components/UserNotificationsPopover";
import MobileDesktopHeader from "@/shared/components/header/MobileDesktopHeader";
import MobileDesktopSidebar from "@/shared/components/sidebar/MobileDesktopSidebar";
import useScrollbarWidth from "@/shared/hooks/ui/scrollbar/useScrollbarWidth";
import { useRef, useMemo } from "react";
import { AccountInfo, HeaderBadgesMeta } from "@/shared/types/components/header.types";
import { TogglesMap } from "@/shared/types/components/toggle.types";
import useDesktopToggleBehavior from "../hooks/useDesktopSidebarToggle";
import ChatPanel from "@/features/chat/components/ChatPanel";

const DesktopLayout = () => {
  const { user } = useUser();
  const { isTabletDown, isLaptopDown } = useResponsive();
  const layoutRef = useRef<HTMLDivElement | null>(null);

  useScrollbarWidth({
    containerRef: layoutRef,
    cssVarName: "--app-scrollbar-width",
    throttleMs: 60,
  });

  const { collapsed, rtl, desktopLocation, handleToggleSidebarCollapse, handleToggleSidebarRtl } = useDesktopSidebar();

  const { toggles, handleToggleOption } = useDesktopToggleBehavior();

  const { handleOptionClick } = useDesktopSidebarOptionHandler({
    handleChat: () => handleToggleOption("chat"),
    handleNotifications: () => handleToggleOption("notifications"),
    handleAccount: () => handleToggleOption("account"),
    handleAppMenu: () => handleToggleOption("app"),
  });

  // Memoizar togglesState
  const togglesState = useMemo<TogglesMap>(
    () => ({
      menu: toggles["menu"],
      chat: toggles["chat"],
      notifications: toggles["notifications"],
      account: toggles["account"],
      app: toggles["app"],
    }),
    [toggles.menu, toggles.chat, toggles.notifications, toggles.account, toggles.app]
  );

  // Memoizar accountData
  const accountData = useMemo<AccountInfo | undefined>(() => {
    if (!user) return undefined;
    return {
      userName: user.name ?? null,
      accountImageUri: user.avatar ?? null,
      userRole: user.role,
    };
  }, [user?.name, user?.avatar, user?.role]);

  // Memoizar headerBadges
  const headerBadges = useMemo<HeaderBadgesMeta>(
    () => ({
      notifications: 12,
      chat: 0,
    }),
    []
  );

  const isChatOpen = toggles["chat"]?.isOpen ?? false;
  const appMenuToggle = toggles["app"];
  const notificationsToggle = toggles["notifications"];
  const accountToggle = toggles["account"];
  const menuToggle = toggles["menu"];

  return (
    <div
      className={clsx(styles.layoutContainer, isTabletDown && styles.withHeader, rtl && styles.rtl)}
    >
      {!isTabletDown && (
        <DesktopSidebar
          collapsed={collapsed}
          rtl={rtl}
          desktopLocation={desktopLocation}
          handleToggleSidebarCollapse={handleToggleSidebarCollapse}
          handleToggleSidebarRtl={handleToggleSidebarRtl}
          desktopMenuItems={desktopSidebarOptions}
          desktopMenuSettingItems={desktopSidebarSettingsOptions}
          user={user}
          handleOptionClick={handleOptionClick}
          toggles={toggles}
        />
      )}

      {isTabletDown && menuToggle && (
        <MobileDesktopSidebar
          isOpen={menuToggle.isOpen ?? false}
          onClose={menuToggle.close}
          menuItems={desktopSidebarOptions}
          userRole={user?.role}
          desktopLocation={desktopLocation}
          width={280}
          closeOnEsc={true}
        />
      )}

      <main
        data-scroll="desktop-content"
        className={clsx(styles.desktopContent, isTabletDown && styles.withHeader)}
        ref={layoutRef}
      >
        {
          isTabletDown && (
            <MobileDesktopHeader
              onMenuToggle={() => handleToggleOption("menu")}
              menuTriggerRef={toggles["menu"]?.triggerRef}
              togglesState={togglesState}
              accountData={accountData}
              headerBadges={headerBadges}
            />
          )
        }
        <Outlet />
      </main>

      {!isLaptopDown && (
        <ChatPanel isOpen={isChatOpen} onClose={toggles["chat"]?.close} />
      )}

      {appMenuToggle && (
        <AppMenuPopover
          isOpen={appMenuToggle.isOpen ?? false}
          onClose={appMenuToggle.close}
          triggerRef={appMenuToggle.triggerRef}
          userRole={user?.role}
          placement={!isTabletDown ? "right-end" : "bottom-end"}
        />
      )}

      {accountToggle && (
        <AccountMenuPopover
          isOpen={accountToggle.isOpen}
          onClose={accountToggle.close}
          triggerRef={accountToggle.triggerRef}
          name={user?.name}
          email={user?.email}
          avatarUri={user?.avatar}
          userRole={user?.role}
          placement={!isTabletDown ? "right-end" : "bottom-end"}
        />
      )}

      {notificationsToggle && (
        <UserNotificationsPopover
          isOpen={notificationsToggle.isOpen ?? false}
          onClose={notificationsToggle.close}
          triggerRef={notificationsToggle.triggerRef}
          placement={!isTabletDown ? "right-end" : "bottom-end"}
        />
      )}
    </div>
  );
};

export default DesktopLayout;