import { lazy } from "react";
import { Navigate, RouteObject } from "react-router-dom";
import {
  CurrentEventResourceSubPaths,
  CurrentEventResourceDetailSubPaths,
} from "@/shared/constants/paths/app/event/currentEventResourcePaths";

const EditOverviewResourcePage = lazy(() => import("@/features/events/pages/edit/EditEventResourcesPages/EditOverviewResourcePage"));
const EditProjectResourcePage = lazy(() => import("@/features/events/pages/edit/EditEventResourcesPages/EditProjectResourcePage"));
const EditProjectFormLinksPage = lazy(() => import("@/features/events/pages/edit/EditEventResourcesPages/EditProjectFormLinksPage"));
const EditProjectFormLinkDetailPage = lazy(() => import("@/features/events/pages/edit/EditEventResourcesPages/EditProjectFormLinkDetailPage"));
const EditDisciplineResourcePage = lazy(() => import("@/features/events/pages/edit/EditEventResourcesPages/EditDisciplineResourcePage"));
const EditEventResourcesStructure = lazy(() => import("@/features/events/components/EditEventResourcesStructure/EditEventResourcesStructure"));
const EditFormResourcePage = lazy(() => import("@/features/events/pages/edit/EditEventResourcesPages/EditFormResourcePage"));
const EditProjectDetailPage = lazy(() => import("@/features/events/pages/edit/EditEventResourcesPages/EditProjectDetailPage"));
const EditDisciplineDetailPage = lazy(() => import("@/features/events/pages/edit/EditEventResourcesPages/EditDisciplineDetailPage"));
const EditFormDetailPage = lazy(() => import("@/features/events/pages/edit/EditEventResourcesPages/EditFormDetailPage"));
const EditFormBinPage = lazy(() => import("@/features/events/pages/edit/EditEventResourcesPages/EditFormBinPage"));
const EditReportResourcePage = lazy(() => import("@/features/events/pages/edit/EditEventResourcesPages/EditReportResourcePage"));
const EditEvaluationResourcePage = lazy(() => import("@/features/events/pages/edit/EditEventResourcesPages/EditEvaluationResourcePage/EditEvaluationResourcePage"));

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
