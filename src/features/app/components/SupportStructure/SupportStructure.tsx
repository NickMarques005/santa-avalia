import React, { useRef, useMemo } from "react";
import { Outlet, useMatch } from "react-router-dom";
import MainHeader from "@/shared/components/navigation/header/MainHeader";
import MainPageFooter from "@/shared/components/navigation/footer/MainPageFooter";
import AccountMenuPopover from "@/shared/components/overlay/popover/AccountMenuPopover";
import AuthNavigationDrawer from "@/shared/components/overlay/drawer/AuthNavigationDrawer";
import Page from "@/shared/components/layout/Page";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { useGenericToggle } from "@/shared/hooks/toggle/useGenericToggle";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import useScrollbarWidth from "@/shared/hooks/ui/scroll/useScrollbarWidth";
import { CompleteDocumentationPaths } from "@/shared/constants/paths/main/documentationPaths";
import { CompleteHelpPaths } from "@/shared/constants/paths/main/helpPaths";
import { TogglesMap } from "@/shared/types/components/toggle.types";
import { AccountInfo, HeaderBadgesMeta, MainHeaderVariant } from "@/shared/types/components/header.types";
import { MAIN_LAYOUT_SCROLL_ID } from "@/shared/constants/layout/scroll.constants";
import styles from "./SupportStructure.module.scss";
import useDefaultToggleBehavior from "../../hooks/useDefaultToggleBehavior";
import NotificationController from "@/features/notifications/controller/NotificationController";
import { useNotifications } from "@/app/contexts/global/app/notifications/NotificationsContext";

const SupportStructure: React.FC = () => {
  const { user } = useUser();
  const { unreadCount } = useNotifications();
  const { isTabletSmallDown } = useResponsive();
  const layoutRef = useRef<HTMLDivElement | null>(null);

  useScrollbarWidth({
    containerRef: layoutRef,
    cssVarName: "--default-scrollbar-width",
    throttleMs: 60,
  });

  const sidebarToggle = useGenericToggle(false);
  const { toggles } = useDefaultToggleBehavior();

  const togglesState: TogglesMap = {
    menu: sidebarToggle,
    account: toggles.account,
    notifications: toggles.notifications,
    auth: toggles.auth,
  };

  const accountData = useMemo<AccountInfo | undefined>(() => {
    if (!user) return undefined;
    return {
      userName: user.name ?? null,
      accountImageUri: user.avatar ?? null,
      userRole: user.role,
    };
  }, [user?.name, user?.avatar, user?.role]);

  const headerBadges = useMemo<HeaderBadgesMeta>(
    () => ({ notifications: unreadCount }),
    [unreadCount]
  );

  // Resolve a variant do header pela URL — sem prop drilling nem context extra
  const isDocRoute  = !!useMatch(`${CompleteDocumentationPaths.ROOT}/*`);
  const isHelpRoute = !!useMatch(`${CompleteHelpPaths.ROOT}/*`);
  const headerVariant: MainHeaderVariant = isHelpRoute ? "help" : isDocRoute ? "doc" : "doc";

  const accountToggle       = toggles["account"];
  const notificationsToggle = toggles["notifications"];
  const authToggle          = toggles["auth"];

  return (
    <>
      <Page
        scrollable
        scrollId={MAIN_LAYOUT_SCROLL_ID}
        ref={layoutRef}
        withHeader
        withBottomNav={isTabletSmallDown}
        className={styles.root}
        header={
          <MainHeader
            sidebarToggle={sidebarToggle}
            togglesState={togglesState}
            accountData={accountData}
            headerBadges={headerBadges}
            variant={headerVariant}
          />
        }
        footer={<MainPageFooter />}
      >
        <Outlet />
      </Page>

      {!user && isTabletSmallDown && (
        <AuthNavigationDrawer
          open={!!authToggle?.isOpen}
          onClose={authToggle?.toggle ?? (() => {})}
          variant="light"
          side="bottom"
        />
      )}

      {user && accountToggle && (
        <AccountMenuPopover
          isOpen={accountToggle.isOpen}
          onClose={accountToggle.close}
          triggerRef={accountToggle.triggerRef}
          name={user.name}
          email={user.email}
          avatarUri={user.avatar || ""}
          userRole={user.role}
          username={user.username}
          onOpenNotifications={notificationsToggle?.open}
          unreadNotifications={unreadCount}
          placement="bottom-end"
        />
      )}

      {user && notificationsToggle && (
        <NotificationController
          isOpen={notificationsToggle.isOpen}
          onClose={notificationsToggle.close}
          triggerRef={notificationsToggle.triggerRef}
          fallbackTriggerRef={accountToggle?.triggerRef}
          placement="bottom-end"
        />
      )}
    </>
  );
};

export default SupportStructure;