import { RouteObject } from "react-router-dom";
import { lazy } from "react";
import { EventPaths } from "@/shared/constants/paths/app/event/eventPaths";

const CurrentEventPostEventStructure = lazy(
  () => import("@/features/events/subfeatures/post-event/components/CurrentEventPostEventStructure"),
);

// "pos-evento/:id" — evento encerrado/concluído. Ainda não encerrado redireciona para o live.
const CurrentEventPostEventRoutes: RouteObject = {
  path: `${EventPaths.POST_EVENT_PREFIX}/:id`,
  element: <CurrentEventPostEventStructure />,
};

export default CurrentEventPostEventRoutes;
