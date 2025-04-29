import { CompleteDesktopPaths } from "@/resources/paths/app/desktopPaths";
import { useNavigate } from "react-router-dom";

export const useDesktopNavigation = () => {
    const navigate = useNavigate();

    const navigateToDesktopRoot = () => {
        navigate(CompleteDesktopPaths.ROOT, { replace: true });
    };

    const navigateToDashboardOverview = () => {
        navigate(CompleteDesktopPaths.DASHBOARD_OVERVIEW, { replace: true });
    };

    const navigateToDashboardPendingEvents = () => {
        navigate(CompleteDesktopPaths.DASHBOARD_PENDING_EVENTS, { replace: true });
    };

    const navigateToEventsMyEvents = () => {
        navigate(CompleteDesktopPaths.EVENTS_MY_EVENTS, { replace: true });
    };

    const navigateToEventsMyEvaluations = () => {
        navigate(CompleteDesktopPaths.EVENTS_MY_EVALUATIONS, { replace: true });
    };

    const navigateToEventsForms = () => {
        navigate(CompleteDesktopPaths.EVENTS_FORMS, { replace: true });
    };

    const navigateToNotificationsImportantNotices = () => {
        navigate(CompleteDesktopPaths.NOTIFICATIONS_IMPORTANT_NOTICES, { replace: true });
    };

    const navigateToAdminManageUsers = () => {
        navigate(CompleteDesktopPaths.ADMIN_MANAGE_USERS, { replace: true });
    };

    return {
        navigateToDesktopRoot,
        navigateToDashboardOverview,
        navigateToDashboardPendingEvents,
        navigateToEventsMyEvents,
        navigateToEventsMyEvaluations,
        navigateToEventsForms,
        navigateToNotificationsImportantNotices,
        navigateToAdminManageUsers
    };
};