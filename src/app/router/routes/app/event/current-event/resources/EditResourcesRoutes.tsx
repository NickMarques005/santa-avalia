import { Navigate, RouteObject } from "react-router-dom";
import {
  CurrentEventResourceSubPaths,
  CurrentEventResourceDetailSubPaths,
} from "@/shared/constants/paths/app/event/currentEventResourcePaths";
import EditOverviewResourcePage from "@/features/events/pages/edit/EditEventResourcesPages/EditOverviewResourcePage";
import EditProjectResourcePage from "@/features/events/pages/edit/EditEventResourcesPages/EditProjectResourcePage";
import EditProjectFormLinksPage from "@/features/events/pages/edit/EditEventResourcesPages/EditProjectFormLinksPage";
import EditProjectFormLinkDetailPage from "@/features/events/pages/edit/EditEventResourcesPages/EditProjectFormLinkDetailPage";
import EditDisciplineResourcePage from "@/features/events/pages/edit/EditEventResourcesPages/EditDisciplineResourcePage";
import EditEventResourcesStructure from "@/features/events/components/EditEventResourcesStructure/EditEventResourcesStructure";
import EditFormResourcePage from "@/features/events/pages/edit/EditEventResourcesPages/EditFormResourcePage";
import EditProjectDetailPage from "@/features/events/pages/edit/EditEventResourcesPages/EditProjectDetailPage";
import EditDisciplineDetailPage from "@/features/events/pages/edit/EditEventResourcesPages/EditDisciplineDetailPage";
import EditFormDetailPage from "@/features/events/pages/edit/EditEventResourcesPages/EditFormDetailPage";
import EditFormBinPage from "@/features/events/pages/edit/EditEventResourcesPages/EditFormBinPage";
import EditReportResourcePage from "@/features/events/pages/edit/EditEventResourcesPages/EditReportResourcePage";
import EditEvaluationResourcePage from "@/features/events/pages/edit/EditEventResourcesPages/EditEvaluationResourcePage/EditEvaluationResourcePage";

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
      path: CurrentEventResourceDetailSubPaths.PROJECT_FORM_LINKS,
      element: <EditProjectFormLinksPage />,
    },
    {
      path: CurrentEventResourceDetailSubPaths.PROJECT_FORM_LINK_DETAIL,
      element: <EditProjectFormLinkDetailPage />,
    },
    {
      path: CurrentEventResourceDetailSubPaths.PROJECT_DETAIL,
      element: <EditProjectDetailPage />,
    },
    {
      path: CurrentEventResourceSubPaths.DISCIPLINES,
      element: <EditDisciplineResourcePage />,
    },
    {
      path: CurrentEventResourceDetailSubPaths.DISCIPLINE_DETAIL,
      element: <EditDisciplineDetailPage />,
    },
    {
      path: CurrentEventResourceSubPaths.FORMS,
      element: <EditFormResourcePage />,
    },
    {
      path: CurrentEventResourceDetailSubPaths.FORM_BIN,
      element: <EditFormBinPage />,
    },
    {
      path: CurrentEventResourceDetailSubPaths.FORM_DETAIL,
      element: <EditFormDetailPage />,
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
