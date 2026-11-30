import React, { useCallback, useEffect } from "react";
import HelpButton from "@/features/documentation/components/HelpButton";
import {
  SETTINGS_VIEWS,
  SettingsViewType,
} from "../../../../types/settings.view.types";
import { useInternalNavigation } from "@/app/contexts/navigation/InternalNavigationContext/useInternalNavigation";
import { useCollaborationPageView } from "@/shared/hooks/collaboration/useCollaborationPageView";
import { useSettingsCollaboration } from "@/features/events/subfeatures/edit/contexts/SettingsCollaborationContext";
import type { SettingsSectionId } from "@/features/events/subfeatures/edit/contexts/SettingsCollaborationContext";
import CollaboratorStack from "@/shared/components/collaboration/CollaboratorStack";
import SettingsVisibilityView from "../SettingsViews/SettingsVisibilityView";
import SettingsGroupSection from "../SettingsGroupSection";
import SettingsRolesView from "../SettingsViews/SettingsRolesView";
import SettingsDisplayView from "../SettingsViews/SettingsDisplayView";
import SettingsRegistrationView from "../SettingsViews/SettingsRegistrationView";
import SettingsNotificationsView from "../SettingsViews/SettingsNotificationsView";
import SettingsCollaborationView from "../SettingsViews/SettingsCollaborationView";
import SettingsFormBuilderView from "../SettingsViews/SettingsFormBuilderView";
import SettingsEvaluationView from "../SettingsViews/SettingsEvaluationView";
import SettingsSubmissionsView from "../SettingsViews/SettingsSubmissionsView";
import SettingsReportsView from "../SettingsViews/SettingsReportsView";
import SettingsViewNavigation from "../SettingsViewNavigation";
import PageSectionHeader from "@/shared/components/composition/section/PageSectionHeader";
import InfoMessage from "@/shared/components/feedback/message/InfoMessage";
import { useCurrentEventPhase } from "@/features/events/hooks/useCurrentEventPhase";
import styles from "./EventEditSettingsInnerContent.module.scss";
import pageStyles from "../../../EditEventPages.module.scss";
import clsx from "clsx";
import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import SettingsSearchView from "../SettingsViews/SettingsSearchView";
import SettingsSaveFooter from "../SettingsSaveFooter";

interface EventEditSettingsInnerContentProps {
  eventId: string | null;
  // Sem canManageSettings (ver EditEventSettingsPage): navegação entre
  // grupos e busca continuam livres, só o CONTEÚDO de cada seção (campos do
  // form, toggles, ações de colaboração) fica inert — nenhuma alteração ou
  // requisição de save pode ser disparada a partir daqui.
  readOnly?: boolean;
}

// Superfície COMPLETA de EventSettings (todos os grupos) — usada só pela
// rota de edição do evento (EditEventSettingsPage). O equivalente pro evento
// em andamento é EventLiveSettingsInnerContent, que reaproveita boa parte
// destes componentes (SettingsGroupSection, SettingsViewNavigation,
// SettingsSaveFooter, as SettingsViews de Avaliação/Colaboração) mas com um
// subconjunto curado de grupos/campos (ver liveSettingsVisibleGroups.ts).
const EventEditSettingsInnerContent: React.FC<EventEditSettingsInnerContentProps> = ({
  eventId,
  readOnly = false,
}) => {
  const { currentView, navigateTo, isNavigatingForward, canGoBack } =
    useInternalNavigation<SettingsViewType>();

  // Presença de página (nível 1) — "quem está vendo/mexendo em Configurações
  // agora", independente de já estar dentro de uma seção específica (ver
  // useCollaborationPageView). Complementa entriesBySection (nível 2, seção
  // por seção, ver SettingsCollaborationContext), usado no
  // ObjectPresenceBadge de cada card em SettingsGroupSection.
  const { otherActiveActors, isSelfActive } = useCollaborationPageView(eventId, "settings");

  // Sinaliza qual seção está aberta agora, pro badge de outros usuários em
  // SettingsGroupSection — nunca na tela de grupos em si (não é uma seção
  // editável) nem durante busca (RDN §3.4/§4: indicador, nunca lock).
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

  // Só o CONTEÚDO de uma seção (campos do form, toggles) fica inert em modo
  // leitura — nunca a navegação (SettingsGroupSection, busca, back bar),
  // que fica fora daqui (ver GROUPS abaixo e SettingsSearchView/BackBar em
  // BaseViewNavigation).
  // `frozen` = seção congelada com o evento encerrado/cancelado (inscrição, prazos, formulário): mesmo visual de
  // leitura, mas com o motivo explicado. O backend recusa a mudança de qualquer forma.
  const { isClosed, endedLabel } = useCurrentEventPhase();
  const guardReadOnly = useCallback(
    (node: React.ReactElement, frozen = false): React.ReactElement => {
      if (readOnly) {
        return (
          <div className={styles.readOnlyViewContent} inert>
            {node}
          </div>
        );
      }
      if (frozen && isClosed) {
        return (
          <>
            <InfoMessage dismissible={false}
              title={`Configuração congelada — evento ${endedLabel}`}
              description="Estas opções valem só enquanto o evento acontece e não podem mais ser alteradas. Visibilidade, permissões, exibição pública e notificações continuam editáveis."
            />
            <div className={styles.readOnlyViewContent} inert>
              {node}
            </div>
          </>
        );
      }
      return node;
    },
    [readOnly, isClosed, endedLabel],
  );

  const renderView = useCallback(
    (view: SettingsViewType) => {
      switch (view) {
        case SETTINGS_VIEWS.GROUPS:
          return <SettingsGroupSection onNavigate={navigateTo} />;
        case SETTINGS_VIEWS.VISIBILITY:
          return guardReadOnly(<SettingsVisibilityView />);
        case SETTINGS_VIEWS.ROLES:
          return guardReadOnly(<SettingsRolesView />);
        case SETTINGS_VIEWS.DISPLAY:
          return guardReadOnly(<SettingsDisplayView />);
        case SETTINGS_VIEWS.REGISTRATION:
          return guardReadOnly(<SettingsRegistrationView />, true);
        case SETTINGS_VIEWS.NOTIFICATIONS:
          return guardReadOnly(<SettingsNotificationsView />);
        case SETTINGS_VIEWS.EVALUATION:
          return guardReadOnly(<SettingsEvaluationView />);
        case SETTINGS_VIEWS.SUBMISSIONS:
          return guardReadOnly(<SettingsSubmissionsView />);
        case SETTINGS_VIEWS.FORM_BUILDER:
          return guardReadOnly(<SettingsFormBuilderView />, true);
        case SETTINGS_VIEWS.COLLABORATION:
          return guardReadOnly(<SettingsCollaborationView />);
        case SETTINGS_VIEWS.REPORTS:
          return guardReadOnly(<SettingsReportsView />);
        default:
          return <SettingsGroupSection onNavigate={navigateTo} />;
      }
    },
    [navigateTo, guardReadOnly],
  );

  const isGroupsView = currentView === SETTINGS_VIEWS.GROUPS;
  const isSearching = debouncedSearch.trim().length > 0;

  return (
    <div className={clsx(pageStyles.content, pageStyles.maxWidthContainer)}>
      <PageSectionHeader
        title="Configurações do Evento"
        description="Ajuste as preferências do evento: visibilidade, permissões, inscrições e muito mais."
        presence={
          <CollaboratorStack
            otherActors={otherActiveActors}
            isSelfActive={isSelfActive}
            verb="em Configurações"
          />
        }
        bottomContent={
          <div className={styles.searchRow}>
            <SearchDynamicInputField
              value={search}
              onChange={onSearchChange}
              placeholder="Buscar configuração..."
              className={styles.searchInput}
              aria-label="Buscar configuração"
            />
            <HelpButton
              slug="eventos/configuracoes"
              mobileSize="sm"
              ariaLabel="Ajuda sobre as configurações do evento"
            />
          </div>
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

      {!readOnly && <SettingsSaveFooter />}
    </div>
  );
};

export default EventEditSettingsInnerContent;
