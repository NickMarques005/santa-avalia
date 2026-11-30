import React, { useCallback, useEffect } from "react";
import clsx from "clsx";
import {
  SETTINGS_VIEWS,
  SettingsViewType,
} from "@/features/events/subfeatures/edit/types/settings.view.types";
import {
  LIVE_SETTINGS_VISIBLE_GROUPS,
  LIVE_SETTINGS_ALLOWED_SEARCH_ENTRY_IDS,
} from "@/features/events/constants/liveSettingsVisibleGroups";
import { useInternalNavigation } from "@/app/contexts/navigation/InternalNavigationContext/useInternalNavigation";
import { useCollaborationPageView } from "@/shared/hooks/collaboration/useCollaborationPageView";
import { useSettingsCollaboration } from "@/features/events/subfeatures/edit/contexts/SettingsCollaborationContext";
import type { SettingsSectionId } from "@/features/events/subfeatures/edit/contexts/SettingsCollaborationContext";
import CollaboratorStack from "@/shared/components/collaboration/CollaboratorStack";
import PageSectionHeader from "@/shared/components/composition/section/PageSectionHeader";
import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import SettingsGroupSection from "@/features/events/subfeatures/edit/pages/EditEventSettingsPage/components/SettingsGroupSection";
import SettingsViewNavigation from "@/features/events/subfeatures/edit/pages/EditEventSettingsPage/components/SettingsViewNavigation";
import SettingsSaveFooter from "@/features/events/subfeatures/edit/pages/EditEventSettingsPage/components/SettingsSaveFooter";
import SettingsSearchView from "@/features/events/subfeatures/edit/pages/EditEventSettingsPage/components/SettingsViews/SettingsSearchView";
import SettingsEvaluationView from "@/features/events/subfeatures/edit/pages/EditEventSettingsPage/components/SettingsViews/SettingsEvaluationView";
import SettingsCollaborationView from "@/features/events/subfeatures/edit/pages/EditEventSettingsPage/components/SettingsViews/SettingsCollaborationView";
import SettingsReportsView from "@/features/events/subfeatures/edit/pages/EditEventSettingsPage/components/SettingsViews/SettingsReportsView";
import pageStyles from "@/features/events/subfeatures/edit/pages/EditEventPages.module.scss";
import SettingsNotificationsLiveView from "../SettingsViews/SettingsNotificationsLiveView";
import styles from "./EventLiveSettingsInnerContent.module.scss";

interface EventLiveSettingsInnerContentProps {
  eventId: string | null;
  // Sem canManageSettings (ver CurrentEventLiveSettingsPage): navegação entre
  // grupos e busca continuam livres, só o CONTEÚDO de cada seção fica inert —
  // mesmo contrato de EventEditSettingsInnerContent.
  readOnly?: boolean;
}

// Subconjunto curado de EventSettings pro evento em andamento — só os grupos
// de LIVE_SETTINGS_VISIBLE_GROUPS (Avaliação/Notificações/Colaboração
// inteiros, exceto Notificações que usa SettingsNotificationsLiveView com
// menos campos, ver LIVE_SETTINGS_ALLOWED_SEARCH_ENTRY_IDS). Reaproveita a
// mesma navegação/busca/save de EventEditSettingsInnerContent — ambos
// operam sobre o mesmo EventSettings/form (EditEventSettingsProvider), só
// mudam o que é exposto na tela.
const EventLiveSettingsInnerContent: React.FC<EventLiveSettingsInnerContentProps> = ({
  eventId,
  readOnly = false,
}) => {
  const { currentView, navigateTo, isNavigatingForward, canGoBack } =
    useInternalNavigation<SettingsViewType>();

  const { otherActiveActors, isSelfActive } = useCollaborationPageView(eventId, "settings");

  const { announceSectionStart, announceSectionStop } = useSettingsCollaboration();
  useEffect(() => {
    if (currentView === SETTINGS_VIEWS.GROUPS) return;
    const sectionId = currentView as SettingsSectionId;
    announceSectionStart(sectionId);
    return () => announceSectionStop(sectionId);
  }, [currentView, announceSectionStart, announceSectionStop]);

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

  const guardReadOnly = useCallback(
    (node: React.ReactElement): React.ReactElement =>
      readOnly ? (
        <div className={styles.readOnlyViewContent} inert>
          {node}
        </div>
      ) : (
        node
      ),
    [readOnly],
  );

  const renderView = useCallback(
    (view: SettingsViewType) => {
      switch (view) {
        case SETTINGS_VIEWS.GROUPS:
          return (
            <SettingsGroupSection
              onNavigate={navigateTo}
              visibleGroups={LIVE_SETTINGS_VISIBLE_GROUPS}
            />
          );
        case SETTINGS_VIEWS.EVALUATION:
          return guardReadOnly(<SettingsEvaluationView />);
        case SETTINGS_VIEWS.NOTIFICATIONS:
          return guardReadOnly(<SettingsNotificationsLiveView />);
        case SETTINGS_VIEWS.COLLABORATION:
          return guardReadOnly(<SettingsCollaborationView />);
        case SETTINGS_VIEWS.REPORTS:
          return guardReadOnly(<SettingsReportsView />);
        default:
          return (
            <SettingsGroupSection
              onNavigate={navigateTo}
              visibleGroups={LIVE_SETTINGS_VISIBLE_GROUPS}
            />
          );
      }
    },
    [navigateTo, guardReadOnly],
  );

  const isGroupsView = currentView === SETTINGS_VIEWS.GROUPS;
  const isSearching = debouncedSearch.trim().length > 0;

  return (
    <div className={clsx(pageStyles.content, pageStyles.maxWidthContainer)}>
      <PageSectionHeader
        title="Configurações do Evento em Andamento"
        description="Ajustes de avaliação, notificações e colaboração em tempo real disponíveis enquanto o evento está rolando."
        presence={
          <CollaboratorStack
            otherActors={otherActiveActors}
            isSelfActive={isSelfActive}
            verb="em Configurações"
          />
        }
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
              allowedViews={LIVE_SETTINGS_VISIBLE_GROUPS}
              allowedEntryIds={LIVE_SETTINGS_ALLOWED_SEARCH_ENTRY_IDS}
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

      {!readOnly && <SettingsSaveFooter />}
    </div>
  );
};

export default EventLiveSettingsInnerContent;
