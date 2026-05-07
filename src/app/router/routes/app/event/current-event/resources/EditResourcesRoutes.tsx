import { Navigate, RouteObject } from "react-router-dom";
import { CurrentEventResourceSubPaths } from "@/shared/constants/paths/app/event/currentEventResourcePaths";
import EditEventResourcesStructure from "@/features/events/components/EditEventResourcesStructure";
import EditProjectResourcePage from "@/features/events/pages/edit/EditEventResourcesPages/EditProjectResourcePage";
import EditDisciplineResourcePage from "@/features/events/pages/edit/EditEventResourcesPages/EditDisciplineResourcePage";
import EditEvaluationResourcePage from "@/features/events/pages/edit/EditEventResourcesPages/EditEvaluationResourcePage";
import EditReportResourcePage from "@/features/events/pages/edit/EditEventResourcesPages/EditReportResourcePage";

const EditResourcesRoutes: RouteObject = {
  element: <EditEventResourcesStructure />,
  children: [
    // Default redirect para projetos
    {
      index: true,
      element: <Navigate to={CurrentEventResourceSubPaths.PROJECTS} replace />,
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
      path: CurrentEventResourceSubPaths.EVALUATIONS,
      element: <EditEvaluationResourcePage />,
    },
    {
      path: CurrentEventResourceSubPaths.REPORTS,
      element: <EditReportResourcePage />,
    },
  ],
};

export default EditResourcesRoutes;