import { lazyPage } from "@/app/router/helpers/lazyPage";
import { RouteObject } from "react-router-dom";
import { EventPaths } from "@/shared/constants/paths/app/event/eventPaths";

// "pos-evento/:id" — evento encerrado/concluído. Ainda não encerrado redireciona para o live.
const CurrentEventPostEventRoutes: RouteObject = {
  path: `${EventPaths.POST_EVENT_PREFIX}/:id`,
  lazy: lazyPage(() => import("@/features/events/subfeatures/post-event/components/CurrentEventPostEventStructure")),
};

export default CurrentEventPostEventRoutes;
