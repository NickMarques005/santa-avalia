import { Navigate, RouteObject } from "react-router-dom";
import { CurrentEventResourceSubPaths } from "@/shared/constants/paths/app/event/currentEventResourcePaths";
import EditOverviewResourcePage from "@/features/events/pages/edit/EditEventResourcesPages/EditOverviewResourcePage";
import EditProjectResourcePage from "@/features/events/pages/edit/EditEventResourcesPages/EditProjectResourcePage";
import EditDisciplineResourcePage from "@/features/events/pages/edit/EditEventResourcesPages/EditDisciplineResourcePage";
import EditEventResourcesStructure from "@/features/events/components/EditEventResourcesStructure/EditEventResourcesStructure";
import EditFormResourcePage from "@/features/events/pages/edit/EditEventResourcesPages/EditFormResourcePage";

const EditResourcesRoutes: RouteObject = {
  element: <EditEventResourcesStructure />,
  children: [
    {
      index: true,
      element: <Navigate to={CurrentEventResourceSubPaths.OVERVIEW} replace />,
    },
    {
      path: CurrentEventResourceSubPaths.OVERVIEW,
      element: <EditOverviewResourcePage />,
    },
    {
      path: CurrentEventResourceSubPaths.PROJECTS,
      element: <EditProjectResourcePage />,
    },
    {
      path: CurrentEventResourceSubPaths.DISCIPLINES,
      element: <EditDisciplineResourcePage />,
    },
    {
      path: CurrentEventResourceSubPaths.FORMS,
      element: <EditFormResourcePage />,
    },
    {
      path: CurrentEventResourceSubPaths.EVALUATIONS,
      element: <></>,
    },
    {
      path: CurrentEventResourceSubPaths.REPORTS,
      element: <></>,
    },
  ],
};

export default EditResourcesRoutes;