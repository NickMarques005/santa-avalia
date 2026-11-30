import { lazyPage } from "@/app/router/helpers/lazyPage";
import { Navigate, RouteObject } from "react-router-dom";
import {
  CurrentEventResourceSubPaths,
  CurrentEventResourceDetailSubPaths,
} from "@/shared/constants/paths/app/event/currentEventResourcePaths";

const EditResourcesRoutes: RouteObject = {
  lazy: lazyPage(() => import("@/features/events/subfeatures/edit/components/EditEventResourcesStructure/EditEventResourcesStructure")),
  children: [
    {
      index: true,
      element: <Navigate to={CurrentEventResourceSubPaths.OVERVIEW} replace />,
    },
    {
      path: CurrentEventResourceSubPaths.OVERVIEW,
      lazy: lazyPage(() => import("@/features/events/subfeatures/edit/pages/EditEventResourcesPages/EditOverviewResourcePage")),
    },
    {
      path: CurrentEventResourceSubPaths.PROJECTS,
      lazy: lazyPage(() => import("@/features/events/subfeatures/edit/pages/EditEventResourcesPages/EditProjectResourcePage")),
    },
    {
      path: CurrentEventResourceDetailSubPaths.PROJECT_FORM_LINKS,
      lazy: lazyPage(() => import("@/features/events/subfeatures/edit/pages/EditEventResourcesPages/EditProjectFormLinksPage")),
    },
    {
      path: CurrentEventResourceDetailSubPaths.PROJECT_FORM_LINK_DETAIL,
      lazy: lazyPage(() => import("@/features/events/subfeatures/edit/pages/EditEventResourcesPages/EditProjectFormLinkDetailPage")),
    },
    {
      path: CurrentEventResourceDetailSubPaths.PROJECT_DETAIL,
      lazy: lazyPage(() => import("@/features/events/subfeatures/edit/pages/EditEventResourcesPages/EditProjectDetailPage")),
    },
    {
      path: CurrentEventResourceSubPaths.DISCIPLINES,
      lazy: lazyPage(() => import("@/features/events/subfeatures/edit/pages/EditEventResourcesPages/EditDisciplineResourcePage")),
    },
    {
      path: CurrentEventResourceDetailSubPaths.DISCIPLINE_DETAIL,
      lazy: lazyPage(() => import("@/features/events/subfeatures/edit/pages/EditEventResourcesPages/EditDisciplineDetailPage")),
    },
    {
      path: CurrentEventResourceSubPaths.FORMS,
      lazy: lazyPage(() => import("@/features/events/subfeatures/edit/pages/EditEventResourcesPages/EditFormResourcePage")),
    },
    {
      path: CurrentEventResourceDetailSubPaths.FORM_BIN,
      lazy: lazyPage(() => import("@/features/events/subfeatures/edit/pages/EditEventResourcesPages/EditFormBinPage")),
    },
    {
      path: CurrentEventResourceDetailSubPaths.FORM_DETAIL,
      lazy: lazyPage(() => import("@/features/events/subfeatures/edit/pages/EditEventResourcesPages/EditFormDetailPage")),
    },
    {
      path: CurrentEventResourceSubPaths.EVALUATIONS,
      lazy: lazyPage(() => import("@/features/events/subfeatures/edit/pages/EditEventResourcesPages/EditEvaluationResourcePage/EditEvaluationResourcePage")),
    },
    {
      path: CurrentEventResourceSubPaths.REPORTS,
      lazy: lazyPage(() => import("@/features/events/subfeatures/edit/pages/EditEventResourcesPages/EditReportResourcePage")),
    },
  ],
};

export default EditResourcesRoutes;
