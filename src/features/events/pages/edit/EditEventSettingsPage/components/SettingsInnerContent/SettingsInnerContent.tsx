import React, { useCallback } from "react";
import {
  SETTINGS_VIEWS,
  SettingsViewType,
} from "../../../../../types/edit/settings.view.types";
import { useInternalNavigation } from "@/app/contexts/navigation/InternalNavigationContext/useInternalNavigation";
import SettingsVisibilityView from "../SettingsViews/SettingsVisibilityView";
import SettingsGroupSection from "../SettingsGroupSection";
import SettingsRolesView from "../SettingsViews/SettingsRolesView";
import SettingsChatView from "../SettingsViews/SettingsChatView";
import SettingsRegistrationView from "../SettingsViews/SettingsRegistrationView";
import SettingsNotificationsView from "../SettingsViews/SettingsNotificationsView";
import SettingsCollaborationView from "../SettingsViews/SettingsCollaborationView";
import SettingsFeedbackView from "../SettingsViews/SettingsFeedbackView";
import SettingsFormBuilderView from "../SettingsViews/SettingsFormBuilderView";
import SettingsEvaluationView from "../SettingsViews/SettingsEvaluationView";
import SettingsSubmissionsView from "../SettingsViews/SettingsSubmissionsView";
import SettingsViewNavigation from "../SettingsViewNavigation";
import PageSectionHeader from "@/shared/components/composition/section/PageSectionHeader";
import styles from "./SettingsInnerContent.module.scss";
import pageStyles from "../../../EditEventPages.module.scss";
import clsx from "clsx";
import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import SettingsSearchView from "../SettingsViews/SettingsSearchView";
import SettingsAdvancedView from "../SettingsViews/SettingsAdvancedView";

const SettingsInnerContent: React.FC = () => {
  const { currentView, navigateTo, isNavigatingForward, canGoBack } =
    useInternalNavigation<SettingsViewType>();

  const { search, debouncedSearch, onSearchChange } = useSearchInput({
    debounceMs: 300,
  });

  const handleSearchNavigate = useCallback(
    (view: SettingsViewType) => {
      onSearchChange("");
      navigateTo(view);
    },
    [navigateTo, onSearchChange],
  );

  const renderView = useCallback(
    (view: SettingsViewType) => {
      switch (view) {
        case SETTINGS_VIEWS.GROUPS:
          return <SettingsGroupSection onNavigate={navigateTo} />;
        case SETTINGS_VIEWS.VISIBILITY:
          return <SettingsVisibilityView />;
        case SETTINGS_VIEWS.ROLES:
          return <SettingsRolesView />;
        case SETTINGS_VIEWS.CHAT:
          return <SettingsChatView />;
        case SETTINGS_VIEWS.REGISTRATION:
          return <SettingsRegistrationView />;
        case SETTINGS_VIEWS.NOTIFICATIONS:
          return <SettingsNotificationsView />;
        case SETTINGS_VIEWS.EVALUATION:
          return <SettingsEvaluationView />;
        case SETTINGS_VIEWS.SUBMISSIONS:
          return <SettingsSubmissionsView />;
        case SETTINGS_VIEWS.FORM_BUILDER:
          return <SettingsFormBuilderView />;
        case SETTINGS_VIEWS.FEEDBACK:
          return <SettingsFeedbackView />;
        case SETTINGS_VIEWS.COLLABORATION:
          return <SettingsCollaborationView />;
        case SETTINGS_VIEWS.ADVANCED:
          return <SettingsAdvancedView />;
        default:
          return <SettingsGroupSection onNavigate={navigateTo} />;
      }
    },
    [navigateTo],
  );

  const isGroupsView = currentView === SETTINGS_VIEWS.GROUPS;
  const isSearching = debouncedSearch.trim().length > 0;

  return (
    <div className={clsx(pageStyles.content, pageStyles.minWidthContainer)}>
      <PageSectionHeader
        title="Configurações do Evento"
        description="Ajuste as preferências do evento: visibilidade, permissões, chat, inscrições e muito mais."
        bottomContent={
          <SearchDynamicInputField
            value={search}
            onChange={onSearchChange}
            placeholder="Buscar configuração..."
            className={styles.searchInput}
            aria-label="Buscar configuração"
          />
        }
      />

      <div className={pageStyles.sectionContainer}>
        <div className={styles.navigationWrapper}>
          {isSearching ? (
            <SettingsSearchView
              query={debouncedSearch}
              onNavigate={handleSearchNavigate}
            />
          ) : (
            <SettingsViewNavigation
              currentView={currentView}
              isNavigatingForward={isNavigatingForward}
              renderView={renderView}
              showBackBar={!isGroupsView && canGoBack()}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default SettingsInnerContent;
