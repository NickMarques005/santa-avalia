import { Navigate, Outlet, RouteObject } from "react-router-dom";
import { CurrentEventViewPaths } from "@/shared/constants/paths/app/event/currentEventPaths";
import CurrentEventViewPageStructure from "@/features/event/components/view/base/CurrentEventViewStructure";
import CurrentEventViewProjectsPage from "@/features/event/pages/view/CurrentEventViewProjectsPage";
import CurrentEventViewMembersPage from "@/features/event/pages/view/CurrentEventViewMembersPage";
import CurrentEventViewActivitiesPage from "@/features/event/pages/view/CurrentEventViewActivitiesPage";
import CurrentEventViewGeneralPage from "@/features/event/pages/view/CurrentEventViewGeneralPage";
import CurrentEventViewReportsPage from "@/features/event/pages/view/CurrentEventViewReportsPage";

const SectionLayout = ({ name }: { name: string }) => (
  <div style={{ padding: 20 }}>
    <h3>{name}</h3>
    <Outlet />
  </div>
);

const CurrentEventViewRoutes: RouteObject = {
  // path is the slug route used under /eventos
  path: CurrentEventViewPaths.VIEW_ROUTE, // ":slug"
  element: <CurrentEventViewPageStructure />,
  children: [

    { index: true, element: <Navigate to={CurrentEventViewPaths.GENERAL} replace /> },

    // /eventos/:slug/geral
    { path: CurrentEventViewPaths.GENERAL, element: <CurrentEventViewGeneralPage /> },

    // /eventos/:slug/projetos
    {
      path: CurrentEventViewPaths.PROJECTS,
      element: <CurrentEventViewProjectsPage />,
      children: [
        { index: true, element: <CurrentEventViewProjectsPage /> },
        { path: ":projectId", element: <div>Detalhes do projeto</div> },
      ],
    },

    // /eventos/:slug/membros
    { path: CurrentEventViewPaths.MEMBERS, element: <CurrentEventViewMembersPage /> },

    // /eventos/:slug/atividades
    {
      path: CurrentEventViewPaths.ACTIVITIES,
      element: <CurrentEventViewActivitiesPage />,
      children: [
        { index: true, element: <CurrentEventViewActivitiesPage /> },
        { path: ":activityId", element: <div>Detalhes da atividade</div> },
      ],
    },

    // /eventos/:slug/relatorios
    {
      path: CurrentEventViewPaths.REPORTS,
      element: <CurrentEventViewReportsPage />,
      children: [
        { index: true, element: <CurrentEventViewReportsPage /> },
        { path: ":projectId", element: <div>Detalhes do relatório</div> },
      ],
    },

    // extras — sessões
    { path: CurrentEventViewPaths.SESSIONS, element: <SectionLayout name="Sessões" /> },
  ],
};

export default CurrentEventViewRoutes;