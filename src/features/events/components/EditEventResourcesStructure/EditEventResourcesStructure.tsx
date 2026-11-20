import React, { useMemo, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import clsx from "clsx";
import styles from "./EditEventResourcesStructure.module.scss";
import pageStyles from "../../pages/edit/EditEventPages.module.scss";
import PageSectionHeader from "@/shared/components/composition/section/PageSectionHeader";
import HelpButton from "@/features/documentation/components/HelpButton";
import AppRouteBreadcrumb from "@/shared/components/navigation/breadcrumb/AppRouteBreadcrumb";
import { BREADCRUMB_HIDDEN } from "@/shared/constants/component/breadcrumb.values";
import { RelativeResourcePaths } from "@/shared/constants/paths/app/event/currentEventResourcePaths";
import { CurrentEventEditPaths } from "@/shared/constants/paths/app/event/currentEventEditPaths";
import AppPaths from "@/shared/constants/paths/app/appPaths";
import { EventPaths } from "@/shared/constants/paths/app/event/eventPaths";
import { EditResourceTabType } from "@/features/events/constants/editResourceTab.options";
import {
  ResourceBreadcrumbLabelsProvider,
  useResourceBreadcrumbLabels,
} from "@/features/events/contexts/edit/ResourceBreadcrumbLabelsContext";
import { useCollaborationPageView } from "@/shared/hooks/collaboration/useCollaborationPageView";
import CollaboratorStack from "@/shared/components/collaboration/CollaboratorStack";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { useCurrentEditEvent } from "../../contexts/edit/CurrentEditEventContext";
import { useCreateEventResource } from "../../hooks/useCreateEventResource";
import { useAddDisciplineTemplates } from "../../contexts/edit/AddDisciplineTemplatesContext";
import EditEventResourceTabBar from "./components/EditEventResourceTabBar/EditEventResourceTabBar";
import ResourceActionsRenderer from "./components/ResourceActionsRenderer/ResourceActionsRenderer";
import { ResourceMobileActionsToolbar } from "./components/ResourceActionsRenderer";
import EventImportResourcesPanel from "../EventImportResourcesPanel";
import type { ImportResourceKind } from "@/features/resource-import/constants/importTemplates";

const RESOURCE_PAGE_META: Record<
  EditResourceTabType,
  { title: string; description: string }
> = {
  overview: {
    title: "Recursos do Evento",
    description:
      "Centralize projetos, disciplinas, forms, avaliações e relatórios vinculados a este evento.",
  },
  projects: {
    title: "Projetos do Evento",
    description:
      "Gerencie projetos, equipes, entregas e apresentações vinculadas a este evento.",
  },
  disciplines: {
    title: "Disciplinas do Evento",
    description:
      "Gerencie as disciplinas e os professores responsáveis por este evento.",
  },
  forms: {
    title: "Formulários do Evento",
    description:
      "Gerencie os formulários de avaliação vinculados a este evento.",
  },
  evaluations: {
    title: "Avaliações do Evento",
    description:
      "Acompanhe as avaliações realizadas pelos avaliadores neste evento.",
  },
  reports: {
    title: "Relatórios do Evento",
    description:
      "Gere e acompanhe relatórios com métricas e análises deste evento.",
  },
};

const BASE_BREADCRUMB_LABEL_MAP: Record<string, string> = {
  [AppPaths.ROOT]: BREADCRUMB_HIDDEN,
  [EventPaths.ROOT]: BREADCRUMB_HIDDEN,
  [CurrentEventEditPaths.EDIT_ROUTE]: BREADCRUMB_HIDDEN,
  [CurrentEventEditPaths.RESOURCES]: "Recursos",
  [RelativeResourcePaths.OVERVIEW]: "Visão Geral",
  [RelativeResourcePaths.PROJECTS]: "Projetos",
  [RelativeResourcePaths.DISCIPLINES]: "Disciplinas",
  [RelativeResourcePaths.FORMS]: "Forms",
  [RelativeResourcePaths.EVALUATIONS]: "Avaliações",
  [RelativeResourcePaths.REPORTS]: "Relatórios",
};

// Provider por fora — useResourceBreadcrumbLabels() (usado no conteúdo, pra
// juntar os labels vindos das páginas de detalhe no breadcrumbLabelMap)
// precisa estar numa descendente do Provider, não no mesmo componente que o
// renderiza.
const EditEventResourcesStructure: React.FC = () => (
  <ResourceBreadcrumbLabelsProvider>
    <EditEventResourcesStructureContent />
  </ResourceBreadcrumbLabelsProvider>
);

const EditEventResourcesStructureContent: React.FC = () => {
  const location = useLocation();
  const { currentEvent } = useCurrentEditEvent();
  const eventId = currentEvent?.event?.id ?? null;
  const {  handleCreateEventResource } = useCreateEventResource();
  const { open: openAddDisciplineTemplates } = useAddDisciplineTemplates();
  const { isTabletSmallDown } = useResponsive();
  const { labels: breadcrumbLabels } = useResourceBreadcrumbLabels();
  // kind fica guardado ao fechar para o painel não trocar de conteúdo durante a animação de saída
  const [importKind, setImportKind] = useState<ImportResourceKind>("projects");
  const [isImportOpen, setIsImportOpen] = useState(false);
  const openImport = (kind: ImportResourceKind) => {
    setImportKind(kind);
    setIsImportOpen(true);
  };
  // Presença de página (nível 1) — "quem está vendo/mexendo em Recursos
  // agora", populando o CollaboratorStack do header. Se mescla naturalmente
  // com as entries de object/field presence de ResourcesCollaborationProvider
  // (dedupe por actor.id, ver useCollaborationPageView).
  const { otherActiveActors, isSelfActive } = useCollaborationPageView(
    eventId,
    "resources",
  );

  const activeTab = useMemo<EditResourceTabType>(() => {
    const path = location.pathname;
    if (path.includes(`/${RelativeResourcePaths.PROJECTS}`)) return "projects";
    if (path.includes(`/${RelativeResourcePaths.DISCIPLINES}`))
      return "disciplines";
    if (path.includes(`/${RelativeResourcePaths.FORMS}`)) return "forms";
    if (path.includes(`/${RelativeResourcePaths.EVALUATIONS}`))
      return "evaluations";
    if (path.includes(`/${RelativeResourcePaths.REPORTS}`)) return "reports";
    return "overview";
  }, [location.pathname]);

  const meta = RESOURCE_PAGE_META[activeTab];

  const breadcrumbLabelMap = useMemo(() => {
    // A rota de edição usa o id do evento na URL (":id"), não o slug — a
    // chave precisa ser o id pra substituir o segmento cru no breadcrumb.
    const base = !currentEvent?.event.id
      ? BASE_BREADCRUMB_LABEL_MAP
      : {
          ...BASE_BREADCRUMB_LABEL_MAP,
          [currentEvent.event.id]: currentEvent.event.name,
        };
    // labels registrados pelas páginas de detalhe (ex: nome da disciplina no
    // lugar do id cru na URL) sempre por cima dos labels fixos/base.
    return { ...base, ...breadcrumbLabels };
  }, [currentEvent?.event.id, currentEvent?.event.name, breadcrumbLabels]);

  return (
    <>
      {isTabletSmallDown && (
        <ResourceMobileActionsToolbar
          activeTab={activeTab}
          onCreateResource={handleCreateEventResource}
          onAddDisciplineTemplates={openAddDisciplineTemplates}
          onImportResources={openImport}
        />
      )}
      <EventImportResourcesPanel
        eventId={eventId}
        kind={importKind}
        isOpen={isImportOpen}
        onClose={() => setIsImportOpen(false)}
      />
      <div
        className={clsx(
          pageStyles.content,
          pageStyles.maxWidthContainer,
          isTabletSmallDown && styles.hasMobileActionsToolbar,
        )}
      >
        <div className={styles.breadcrumbRow}>
          <AppRouteBreadcrumb
            size="sm"
            variant="red"
            labelMap={breadcrumbLabelMap}
            className={styles.breadcrumb}
          />
          <HelpButton
            slug="eventos/recursos"
            size="sm"
            mobileSize="xs"
            variant="ghost"
            ariaLabel="Ajuda sobre os recursos do evento"
          />
        </div>

        <PageSectionHeader
          title={meta.title}
          description={meta.description}
          presence={
            !isTabletSmallDown ? (
              <CollaboratorStack
                otherActors={otherActiveActors}
                isSelfActive={isSelfActive}
                verb="por aqui"
              />
            ) : undefined
          }
          rightContent={
            !isTabletSmallDown ? (
              <ResourceActionsRenderer
                activeTab={activeTab}
                onCreateResource={handleCreateEventResource}
                onAddDisciplineTemplates={openAddDisciplineTemplates}
                onImportResources={openImport}
              />
            ) : undefined
          }
        />

        <div className={styles.resourceContainer}>
          <div className={styles.tabBarWrap}>
            <EditEventResourceTabBar />
          </div>

          <Outlet />
        </div>
      </div>
    </>
  );
};

export default EditEventResourcesStructure;
