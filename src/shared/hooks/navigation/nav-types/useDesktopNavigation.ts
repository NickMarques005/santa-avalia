import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import { useNavigationHelper } from "../helper/useNavigationHelper";

interface NavigateParams {
  replace?: boolean;
  state?: Record<string, unknown>;
}

export const useDesktopNavigation = () => {
  const { navigateTo, hardNavigateTo } = useNavigationHelper();

  return {
    // app root
    navigateToDesktopRoot: (params?: NavigateParams) =>
      navigateTo(CompleteDesktopPaths.ROOT, params),

    hardNavigateToDesktopRoot: () =>
      hardNavigateTo(CompleteDesktopPaths.ROOT),

    // workspace
    navigateToWorkspaceMyEvents: (params?: NavigateParams) =>
      navigateTo(CompleteDesktopPaths.WORKSPACE_MY_EVENTS, params),

    hardNavigateToWorkspaceMyEvents: () =>
      hardNavigateTo(CompleteDesktopPaths.WORKSPACE_MY_EVENTS),

    navigateToWorkspaceMyEvaluations: (params?: NavigateParams) =>
      navigateTo(CompleteDesktopPaths.WORKSPACE_MY_EVALUATIONS, params),

    hardNavigateToWorkspaceMyEvaluations: () =>
      hardNavigateTo(CompleteDesktopPaths.WORKSPACE_MY_EVALUATIONS),

    navigateToWorkspaceMyForms: (params?: NavigateParams) =>
      navigateTo(CompleteDesktopPaths.WORKSPACE_MY_FORMS, params),

    // library
    navigateToLibraryTemplates: (params?: NavigateParams) =>
      navigateTo(CompleteDesktopPaths.LIBRARY_TEMPLATES, params),

    navigateToLibraryReports: (params?: NavigateParams) =>
      navigateTo(CompleteDesktopPaths.LIBRARY_REPORTS, params),

    navigateToLibraryFiles: (params?: NavigateParams) =>
      navigateTo(CompleteDesktopPaths.LIBRARY_FILES, params),

    // activities
    navigateToActivitiesMyActivities: (params?: NavigateParams) =>
      navigateTo(CompleteDesktopPaths.ACTIVITIES_MY_ACTIVITIES, params),

    navigateToActivitiesTasks: (params?: NavigateParams) =>
      navigateTo(CompleteDesktopPaths.ACTIVITIES_TASKS, params),
  };
};

export type UseDesktopNavigation = ReturnType<typeof useDesktopNavigation>;
export default useDesktopNavigation;