import { CompleteDesktopPaths } from "@/resources/paths/app/desktopPaths";
import { useProgressNavigationWrapper } from "../wrapper/useProgressNavigationWrapper";

export const useDesktopNavigation = () => {
    const { navigateWithProgress } = useProgressNavigationWrapper();

    return {
        navigateToDesktopRoot: (params = {}) =>
            navigateWithProgress({ path: CompleteDesktopPaths.ROOT, ...params }),

        hardNavigateToDesktopRoot: (params = {}) =>
            navigateWithProgress({ path: CompleteDesktopPaths.ROOT, options: { reload: true }, ...params }),

        navigateToDashboardOverview: (params = {}) =>
            navigateWithProgress({ path: CompleteDesktopPaths.DASHBOARD_OVERVIEW, ...params }),

        hardNavigateToDashboardOverview: (params = {}) =>
            navigateWithProgress({ path: CompleteDesktopPaths.DASHBOARD_OVERVIEW, options: { reload: true }, ...params }),

        navigateToDashboardPendingEvents: (params = {}) =>
            navigateWithProgress({ path: CompleteDesktopPaths.DASHBOARD_PENDING_EVENTS, ...params }),

        navigateToEventsMyEvents: (params = {}) =>
            navigateWithProgress({ path: CompleteDesktopPaths.EVENTS_MY_EVENTS, ...params }),

        hardNavigateToEventsMyEvents: (params = {}) =>
            navigateWithProgress({ path: CompleteDesktopPaths.EVENTS_MY_EVENTS, options: { reload: true }, ...params }),

        navigateToEventsMyEvaluations: (params = {}) =>
            navigateWithProgress({ path: CompleteDesktopPaths.EVENTS_MY_EVALUATIONS, ...params }),

        navigateToEventsForms: (params = {}) =>
            navigateWithProgress({ path: CompleteDesktopPaths.EVENTS_FORMS, ...params }),

        navigateToNotificationsImportantNotices: (params = {}) =>
            navigateWithProgress({ path: CompleteDesktopPaths.NOTIFICATIONS_IMPORTANT_NOTICES, ...params }),

        navigateToAdminManageUsers: (params = {}) =>
            navigateWithProgress({ path: CompleteDesktopPaths.ADMIN_MANAGE_USERS, ...params }),
    };
};
