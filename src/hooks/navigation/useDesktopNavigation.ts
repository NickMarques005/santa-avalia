import { DesktopPaths } from "@/resources/paths/app/desktopPaths";
import { useNavigate } from "react-router-dom";

export const useDesktopNavigation = () => {
    const navigate = useNavigate();

    const navigateToDesktopRoot = () => {
        navigate(DesktopPaths.ROOT, { replace: true });
    };

    const navigateToDashboardOverview = () => {
        navigate(DesktopPaths.DASHBOARD_OVERVIEW, { replace: true });
    };

    const navigateToDashboardPendingEvents = () => {
        navigate(DesktopPaths.DASHBOARD_PENDING_EVENTS, { replace: true });
    };

    const navigateToEventsMyEvents = () => {
        navigate(DesktopPaths.EVENTS_MY_EVENTS, { replace: true });
    };

    const navigateToEventsMyEvaluations = () => {
        navigate(DesktopPaths.EVENTS_MY_EVALUATIONS, { replace: true });
    };

    const navigateToEventsForms = () => {
        navigate(DesktopPaths.EVENTS_FORMS, { replace: true });
    };

    const navigateToNotificationsImportantNotices = () => {
        navigate(DesktopPaths.NOTIFICATIONS_IMPORTANT_NOTICES, { replace: true });
    };

    const navigateToAdminManageUsers = () => {
        navigate(DesktopPaths.ADMIN_MANAGE_USERS, { replace: true });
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