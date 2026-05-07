import { useCallback, useMemo } from "react";
import { useInternalNavigation } from "@/shared/hooks/internal-navigation/useInternalNavigation";
import { SETTINGS_VIEW_METADATA, SETTINGS_VIEWS, SettingsViewType } from "../../../../types/edit/settings.view.types";

export const useEventSettingsNavigation = () => {
  const {
    currentView,
    navigateTo,
    goBack,
    canGoBack,
    isNavigatingForward,
    reset,
  } = useInternalNavigation<SettingsViewType>(SETTINGS_VIEWS.GROUPS);

  const handleNavigate = useCallback(
    (view: SettingsViewType) => {
      navigateTo(view);
    },
    [navigateTo]
  );

  const currentViewMeta = useMemo(
    () => SETTINGS_VIEW_METADATA[currentView],
    [currentView]
  );

  const isGroupsView = useMemo(
    () => currentView === SETTINGS_VIEWS.GROUPS,
    [currentView]
  );

  const navigateToVisibility = useCallback(() => {
    navigateTo(SETTINGS_VIEWS.VISIBILITY);
  }, [navigateTo]);

  const navigateToRoles = useCallback(() => {
    navigateTo(SETTINGS_VIEWS.ROLES);
  }, [navigateTo]);

  const navigateToChat = useCallback(() => {
    navigateTo(SETTINGS_VIEWS.CHAT);
  }, [navigateTo]);

  const navigateToRegistration = useCallback(() => {
    navigateTo(SETTINGS_VIEWS.REGISTRATION);
  }, [navigateTo]);

  const navigateToNotifications = useCallback(() => {
    navigateTo(SETTINGS_VIEWS.NOTIFICATIONS);
  }, [navigateTo]);

  const navigateToAnalytics = useCallback(() => {
    navigateTo(SETTINGS_VIEWS.ANALYTICS);
  }, [navigateTo]);

  const navigateToEvaluation = useCallback(() => {
    navigateTo(SETTINGS_VIEWS.EVALUATION);
  }, [navigateTo]);

  const navigateToSubmissions = useCallback(() => {
    navigateTo(SETTINGS_VIEWS.SUBMISSIONS);
  }, [navigateTo]);

  const navigateToFormBuilder = useCallback(() => {
    navigateTo(SETTINGS_VIEWS.FORM_BUILDER);
  }, [navigateTo]);

  const navigateToFeedback = useCallback(() => {
    navigateTo(SETTINGS_VIEWS.FEEDBACK);
  }, [navigateTo]);

  const navigateToCollaboration = useCallback(() => {
    navigateTo(SETTINGS_VIEWS.COLLABORATION);
  }, [navigateTo]);

  const navigateToSecurity = useCallback(() => {
    navigateTo(SETTINGS_VIEWS.SECURITY);
  }, [navigateTo]);

  const navigateToGroups = useCallback(() => {
    navigateTo(SETTINGS_VIEWS.GROUPS);
  }, [navigateTo]);

  const resetNavigation = useCallback(() => {
    reset(SETTINGS_VIEWS.GROUPS);
  }, [reset]);

  return {
    // Estado atual
    currentView,
    currentViewMeta,
    isGroupsView,
    canGoBack,
    isNavigatingForward,

    // Navegação genérica
    navigateTo: handleNavigate,
    goBack,
    reset: resetNavigation,

    // Navegação específica (helpers)
    navigateToGroups,
    navigateToVisibility,
    navigateToRoles,
    navigateToChat,
    navigateToRegistration,
    navigateToNotifications,
    navigateToAnalytics,
    navigateToEvaluation,
    navigateToSubmissions,
    navigateToFormBuilder,
    navigateToFeedback,
    navigateToCollaboration,
    navigateToSecurity,
  } as const;
};