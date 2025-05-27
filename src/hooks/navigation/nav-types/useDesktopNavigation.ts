import { GenericNavigateOptions } from "../useGenericNavigation";
import { CompleteDesktopPaths } from "@/resources/paths/app/desktopPaths";
import { useProgressNavigationWrapper } from "../wrapper/useProgressNavigationWrapper";

export const useDesktopNavigation = () => {
    const { navigateWithProgress } = useProgressNavigationWrapper();

    return {
        navigateToDesktopRoot: (options?: GenericNavigateOptions, task?: Promise<any>) =>
            navigateWithProgress(CompleteDesktopPaths.ROOT, options, task),
        hardNavigateToDesktopRoot: (task?: Promise<any>) =>
            navigateWithProgress(CompleteDesktopPaths.ROOT, { reload: true }, task),

        navigateToDashboardOverview: (options?: GenericNavigateOptions, task?: Promise<any>) =>
            navigateWithProgress(CompleteDesktopPaths.DASHBOARD_OVERVIEW, options, task),
        hardNavigateToDashboardOverview: (task?: Promise<any>) =>
            navigateWithProgress(CompleteDesktopPaths.DASHBOARD_OVERVIEW, { reload: true }, task),

        navigateToDashboardPendingEvents: (options?: GenericNavigateOptions, task?: Promise<any>) =>
            navigateWithProgress(CompleteDesktopPaths.DASHBOARD_PENDING_EVENTS, options, task),

        navigateToEventsMyEvents: (options?: GenericNavigateOptions, task?: Promise<any>) =>
            navigateWithProgress(CompleteDesktopPaths.EVENTS_MY_EVENTS, options, task),
        hardNavigateToEventsMyEvents: (task?: Promise<any>) =>
            navigateWithProgress(CompleteDesktopPaths.EVENTS_MY_EVENTS, { reload: true }, task),

        navigateToEventsMyEvaluations: (options?: GenericNavigateOptions, task?: Promise<any>) =>
            navigateWithProgress(CompleteDesktopPaths.EVENTS_MY_EVALUATIONS, options, task),

        navigateToEventsForms: (options?: GenericNavigateOptions, task?: Promise<any>) =>
            navigateWithProgress(CompleteDesktopPaths.EVENTS_FORMS, options, task),

        navigateToNotificationsImportantNotices: (options?: GenericNavigateOptions, task?: Promise<any>) =>
            navigateWithProgress(CompleteDesktopPaths.NOTIFICATIONS_IMPORTANT_NOTICES, options, task),

        navigateToAdminManageUsers: (options?: GenericNavigateOptions, task?: Promise<any>) =>
            navigateWithProgress(CompleteDesktopPaths.ADMIN_MANAGE_USERS, options, task),
    };
};
