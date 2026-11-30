import { lazyPage } from "@/app/router/helpers/lazyPage";
import { RouteObject } from "react-router-dom";
import NotFoundErrorPage from "@/features/error/pages/NotFoundPage";
import { CompletePublicEventPaths, PublicEventPaths } from "@/features/main/constants/publicEventPaths";
import PublicEventDetailsRoutes from "./PublicEventDetailsRoutes";

const PublicEventRoutes: RouteObject[] = [
  {
    path: CompletePublicEventPaths.ROOT,
    errorElement: <NotFoundErrorPage />,
    children: [
      { index: true,                         lazy: lazyPage(() => import("@/features/main/pages/EventsLandingPage")) },
      { path: PublicEventPaths.EXPLORE,      lazy: lazyPage(() => import("@/features/main/pages/AllEventsPage/AllEventsPage")) },
      PublicEventDetailsRoutes,
    ],
  },
];

export default PublicEventRoutes;