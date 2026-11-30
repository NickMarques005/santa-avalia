import { Outlet } from "react-router-dom";
import MainPageHeader from "@/shared/components/navigation/header/MainPageHeader";
import MainPageFooter from "@/shared/components/navigation/footer/MainPageFooter";
import useScrollHandling from "@/shared/hooks/ui/scroll/useScrollHandling";
import MobileMainPageHeader from "@/shared/components/navigation/header/MobileMainPageHeader";
import styles from "./MainStructure.module.scss";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import ScrollToTopButton from "@/shared/components/controls/toggle/button/ScrollToTopButton/ScrollToTopButton";
import { useMainPageHeaderBehavior } from "./hooks/useMainPageHeaderBehavior";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { useEffect, useMemo, useRef } from "react";
import MobileOverlays from "./components/MainMobileOverlaysContainer";
import MainOverlaysContainer from "./components/MainOverlaysContainer";
import useScrollbarWidth from "@/shared/hooks/ui/scroll/useScrollbarWidth";
import AuthNavigationDrawer from "@/shared/components/overlay/drawer/AuthNavigationDrawer";
import {
  AccountInfo,
  HeaderBadgesMeta,
} from "@/shared/types/components/header.types";
import { TogglesMap } from "@/shared/types/components/toggle.types";
import clsx from "clsx";
import { MAIN_LAYOUT_SCROLL_ID } from "@/shared/constants/layout/scroll.constants";
import PublicLiveEventsButton from "../PublicLiveEventsButton";
import PublicSearchButton from "../PublicSearchButton";
import { useNotifications } from "@/app/contexts/global/app/notifications/NotificationsContext/useNotifications";
import NotificationController from "@/features/notifications/controller/NotificationController";

const MainStructure = () => {
  useScrollHandling();
  const layoutRef = useRef<HTMLDivElement | null>(null);

  useScrollbarWidth({
    containerRef: layoutRef,
    cssVarName: "--default-scrollbar-width",
    throttleMs: 60,
  });

  const { isMobileOrTablet, isTabletLargeDown, isMobileLargeDown } =
    useResponsive();
  const { user } = useUser();
  const { unreadCount } = useNotifications();
  const headerBehavior = useMainPageHeaderBehavior();

  const isUserActive = user?.status === "active";
  const isAwaitingApproval = !!user && user.status === "awaiting_approval";

  const togglesState = useMemo<TogglesMap>(
    () => ({
      menu: headerBehavior.mainMenu,
      notifications: isUserActive ? headerBehavior.notifications : undefined,
      account: isUserActive ? headerBehavior.account : undefined,
      awaitingApproval: isAwaitingApproval
        ? headerBehavior.awaitingApproval
        : undefined,
      auth: headerBehavior.auth,
    }),
    [
      isUserActive,
      isAwaitingApproval,
      headerBehavior.mainMenu,
      headerBehavior.notifications,
      headerBehavior.account,
      headerBehavior.awaitingApproval,
      headerBehavior.auth,
    ],
  );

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

  // Busca pública + eventos em andamento: os mesmos no header desktop e no mobile.
  const leadingActions = (
    <>
      <PublicSearchButton />
      <PublicLiveEventsButton />
    </>
  );

  useEffect(() => {
    if (!isMobileOrTablet) {
      headerBehavior.closeAll();
    }
  }, [isMobileOrTablet]);

  return (
    <div
      className={styles.layoutContainer}
      id={MAIN_LAYOUT_SCROLL_ID}
      ref={layoutRef}
    >
      <main className={clsx(styles.mainContent)}>
        {isMobileOrTablet ? (
          <>
            <MobileMainPageHeader
              togglesState={togglesState}
              accountData={accountData}
              headerBadges={headerBadges}
              scrollContainerRef={layoutRef}
              leadingActions={leadingActions}
            />

            <MobileOverlays
              mainMenuOpen={headerBehavior.mainMenu.isOpen}
              onMainMenuClose={headerBehavior.mainMenu.close}
              showUserSidebar={isTabletLargeDown && isUserActive}
              userAccountOpen={headerBehavior.account.isOpen}
              onUserAccountClose={headerBehavior.account.close}
              userName={user?.name}
              username={user?.username || user?.email?.split("@")[0]}
              accountImageUri={user?.avatar}
              userRole={user?.role}
              onNotificationsToggle={() => {
                headerBehavior.account.close();
                headerBehavior.notifications.open();
              }}
              isNotificationsOpen={headerBehavior.notifications.isOpen}
              isAwaitingApproval={isAwaitingApproval}
              awaitingApprovalOpen={headerBehavior.awaitingApproval.isOpen}
              onAwaitingApprovalClose={headerBehavior.awaitingApproval.close}
              awaitingApprovalTriggerRef={
                headerBehavior.awaitingApproval
                  .triggerRef as React.RefObject<HTMLElement>
              }
              user={user}
            />

            {isUserActive && (
              <NotificationController
                isOpen={headerBehavior.notifications.isOpen}
                onClose={headerBehavior.notifications.close}
                triggerRef={
                  headerBehavior.notifications
                    .triggerRef as React.RefObject<HTMLElement>
                }
                fallbackTriggerRef={
                  headerBehavior.account
                    .triggerRef as React.RefObject<HTMLElement>
                }
                placement="bottom-end"
              />
            )}

            {isMobileLargeDown && (
              <AuthNavigationDrawer
                open={!!headerBehavior.auth.isOpen}
                onClose={headerBehavior.auth.close}
                variant="dark"
                side="bottom"
              />
            )}
          </>
        ) : (
          <>
            <MainPageHeader
              togglesState={togglesState}
              accountData={accountData}
              headerBadges={headerBadges}
              scrollContainerRef={layoutRef}
              leadingActions={leadingActions}
              compactActions={<PublicLiveEventsButton />}
            />

            {user && (
              <MainOverlaysContainer
                user={user}
                isUserActive={isUserActive}
                notificationsOpen={headerBehavior.notifications.isOpen}
                onNotificationsClose={headerBehavior.notifications.toggle}
                notificationsTriggerRef={
                  headerBehavior.notifications
                    .triggerRef as React.RefObject<HTMLElement>
                }
                accountMenuOpen={headerBehavior.account.isOpen}
                onAccountMenuClose={headerBehavior.account.close}
                accountMenuTriggerRef={
                  headerBehavior.account
                    .triggerRef as React.RefObject<HTMLElement>
                }
                awaitingApprovalOpen={headerBehavior.awaitingApproval.isOpen}
                onAwaitingApprovalClose={headerBehavior.awaitingApproval.close}
                awaitingApprovalTriggerRef={
                  headerBehavior.awaitingApproval
                    .triggerRef as React.RefObject<HTMLElement>
                }
              />
            )}
          </>
        )}
        <Outlet />
      </main>

      <ScrollToTopButton variant="outline" />
      <MainPageFooter />
    </div>
  );
};

export default MainStructure;
