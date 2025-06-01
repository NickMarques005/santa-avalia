import { CompleteDesktopPaths } from "@/resources/paths/app/desktopPaths";
import { useNavigationHelpers } from "../helper/useNavigationHelpers";

export const useDesktopNavigation = () => {
    const { navigateWithProgress, hardNavigateTo } = useNavigationHelpers();

    return {
        navigateToDesktopRoot: (params = {}) =>
            navigateWithProgress({ path: CompleteDesktopPaths.ROOT, ...params }),

        hardNavigateToDesktopRoot: () =>
            hardNavigateTo(CompleteDesktopPaths.ROOT),

        navigateToDashboardOverview: (params = {}) =>
            navigateWithProgress({ path: CompleteDesktopPaths.DASHBOARD_OVERVIEW, ...params }),

        hardNavigateToDashboardOverview: () =>
            hardNavigateTo(CompleteDesktopPaths.DASHBOARD_OVERVIEW),

        navigateToDashboardPendingEvents: (params = {}) =>
            navigateWithProgress({ path: CompleteDesktopPaths.DASHBOARD_PENDING_EVENTS, ...params }),

        navigateToEventsMyEvents: (params = {}) =>
            navigateWithProgress({ path: CompleteDesktopPaths.EVENTS_MY_EVENTS, ...params }),

        hardNavigateToEventsMyEvents: () =>
            hardNavigateTo(CompleteDesktopPaths.EVENTS_MY_EVENTS),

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
