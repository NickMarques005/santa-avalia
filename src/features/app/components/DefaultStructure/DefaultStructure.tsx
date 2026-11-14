import React, { useRef, useMemo } from "react";
import MainHeader from "@/shared/components/navigation/header/MainHeader";
import styles from "./DefaultStructure.module.scss";
import { Outlet } from "react-router-dom";
import MainPageFooter from "@/shared/components/navigation/footer/MainPageFooter";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { useGenericToggle } from "@/shared/hooks/toggle/useGenericToggle";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { mainHeaderOptions } from "@/shared/constants/options/menu/app/MainHeaderMenu.options";
import MainPaths from "@/shared/constants/paths/mainPaths";
import { MainHeaderOptionKey } from "@/shared/constants/options/menu/app/MainHeaderMenu.options";
import MainBottomNavigation from "@/shared/components/navigation/nav-bar/MainBottomNavigation";
import AccountMenuPopover from "@/shared/components/overlay/popover/AccountMenuPopover";
import AwaitingApprovalPopover from "@/shared/components/overlay/popover/AwaitingApprovalPopover";
import useDefaultToggleBehavior from "../../hooks/useDefaultToggleBehavior";
import useScrollbarWidth from "@/shared/hooks/ui/scroll/useScrollbarWidth";
import AuthNavigationDrawer from "@/shared/components/overlay/drawer/AuthNavigationDrawer";
import Page from "@/shared/components/layout/Page";
import { TogglesMap } from "@/shared/types/components/toggle.types";
import {
  AccountInfo,
  HeaderBadgesMeta,
} from "@/shared/types/components/header.types";
import { MAIN_LAYOUT_SCROLL_ID } from "@/shared/constants/layout/scroll.constants";
import { AppUserStatus } from "@/features/user/types/user.types";
import NotificationController from "@/features/notifications/controller/NotificationController";
import { useNotifications } from "@/app/contexts/global/app/notifications/NotificationsContext/useNotifications";

const routeMap = {
  events: MainPaths.EVENTS,
  collaborators: MainPaths.COLLABORATORS,
  projects: MainPaths.PROJECTS,
  about: MainPaths.ABOUT,
} as Record<MainHeaderOptionKey, string>;

// Status que bloqueiam acesso ao app mas permitem login
const RESTRICTED_STATUSES: AppUserStatus[] = ["awaiting_approval"];

const isRestrictedStatus = (
  status: AppUserStatus,
): status is "awaiting_approval" | "inactive" =>
  RESTRICTED_STATUSES.includes(status);

const DefaultStructure: React.FC = () => {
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

  // Usuário com status restrito vê apenas o popover de awaiting/inactive,
  // sem acesso a notificações.
  const userIsRestricted = !!user && isRestrictedStatus(user.status);
  const userIsActive = !!user && user.status === "active";

  const togglesState: TogglesMap = {
    menu: sidebarToggle,
    account: userIsActive ? toggles.account : undefined,
    notifications: userIsActive ? toggles.notifications : undefined,
    // Toggle do popover de acesso restrito
    awaitingApproval: userIsRestricted ? toggles.awaitingApproval : undefined,
    auth: toggles.auth,
  };

  const accountData = useMemo<AccountInfo | undefined>(() => {
    if (!user) return undefined;
    return {
      userName: user.name ?? null,
      accountImageUri: user.avatar ?? null,
      userRole: user.role,
      userStatus: user.status,
    };
  }, [user?.name, user?.avatar, user?.role, user?.status]);

  const headerBadges = useMemo<HeaderBadgesMeta>(
    () => ({ notifications: unreadCount }),
    [unreadCount],
  );

  const accountToggle = toggles.account;
  const notificationsToggle = toggles.notifications;
  const authToggle = toggles.auth;
  const awaitingApprovalToggle = toggles.awaitingApproval;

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
          />
        }
        footer={<MainPageFooter />}
      >
        <Outlet />
      </Page>

      {isTabletSmallDown && (
        <MainBottomNavigation
          options={mainHeaderOptions}
          routeMap={routeMap}
          activeColor="#d12a30"
          inactiveColor="#666"
          matchEnd={false}
        />
      )}

      {!user && isTabletSmallDown && (
        <AuthNavigationDrawer
          open={!!authToggle?.isOpen}
          onClose={authToggle?.toggle ?? (() => {})}
          variant="light"
          side="bottom"
        />
      )}

      {/* Popover padrão — só para usuários ativos */}
      {userIsActive && user && accountToggle && (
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

      {/* Popover de acesso restrito — awaiting_approval */}
      {userIsRestricted && user && awaitingApprovalToggle && (
        <AwaitingApprovalPopover
          isOpen={awaitingApprovalToggle.isOpen}
          onClose={awaitingApprovalToggle.close}
          triggerRef={awaitingApprovalToggle.triggerRef}
          name={user.name}
          email={user.email}
          avatarUri={user.avatar}
          status={user.status as "awaiting_approval"}
          placement="bottom-end"
        />
      )}

      {userIsActive && user && notificationsToggle && (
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

export default DefaultStructure;
