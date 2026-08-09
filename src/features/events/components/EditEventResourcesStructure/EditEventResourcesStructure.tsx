import React, { useMemo } from "react";
import { Outlet, useLocation } from "react-router-dom";
import clsx from "clsx";
import styles from "./EditEventResourcesStructure.module.scss";
import pageStyles from "../../pages/edit/EditEventPages.module.scss";
import PageSectionHeader from "@/shared/components/composition/section/PageSectionHeader";
import AppRouteBreadcrumb from "@/shared/components/navigation/breadcrumb/AppRouteBreadcrumb";
import { BREADCRUMB_HIDDEN } from "@/shared/constants/component/breadcrumb.values";
import { RelativeResourcePaths } from "@/shared/constants/paths/app/event/currentEventResourcePaths";
import { CurrentEventEditPaths } from "@/shared/constants/paths/app/event/currentEventEditPaths";
import AppPaths from "@/shared/constants/paths/app/appPaths";
import { EventPaths } from "@/shared/constants/paths/app/event/eventPaths";
import { EditResourceTabType } from "@/shared/constants/options/tabs/event/editResourceTab.options";
import ComponentFixedWrapper from "@/shared/components/composition/wrapper/ComponentFixedWrapper";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { useCurrentEvent } from "../../contexts/CurrentEventContext";
import { useCreateEventResource } from "../../hooks/useCreateEventResource";
import EditEventResourceTabBar from "./components/EditEventResourceTabBar/EditEventResourceTabBar";
import ResourceActionsRenderer from "./components/ResourceActionsRenderer/ResourceActionsRenderer";
import { LuPlus } from "react-icons/lu";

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

const EditEventResourcesStructure: React.FC = () => {
  const location = useLocation();
  const { currentEvent } = useCurrentEvent();
  const {  handleCreateEventResource } = useCreateEventResource();
  const { isTabletSmallDown } = useResponsive();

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
    if (!currentEvent?.event.slug) return BASE_BREADCRUMB_LABEL_MAP;
    return {
      ...BASE_BREADCRUMB_LABEL_MAP,
      [currentEvent.event.slug]: currentEvent.event.name,
    };
  }, [currentEvent?.event.slug, currentEvent?.event.name]);

  return (
    <>
      {isTabletSmallDown && (
        <ComponentFixedWrapper position="bottom-right">
          <IconToggleButton
            icon={LuPlus}
            ariaLabel={"Criar novo recurso"}
            title={"Criar Recurso do evento"}
            onClick={() => console.log("Acionar Drawer para escolher recurso")}
            size="xl"
            variant="filled"
            scheme={"action"}
            iconSize={22}
          />
        </ComponentFixedWrapper>
      )}
      <div className={clsx(pageStyles.content, pageStyles.maxWidthContainer)}>
        <AppRouteBreadcrumb
          size="sm"
          variant="red"
          labelMap={breadcrumbLabelMap}
          className={styles.breadcrumb}
        />

        <PageSectionHeader
          title={meta.title}
          description={meta.description}
          rightContent={
            !isTabletSmallDown ? (
              <ResourceActionsRenderer
                activeTab={activeTab}
                onCreateResource={handleCreateEventResource}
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
