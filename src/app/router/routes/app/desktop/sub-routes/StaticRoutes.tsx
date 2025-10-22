import { RouteObject } from "react-router-dom";

export const StaticRoutes: RouteObject[] = [
  {
    path: "formulário/:formId",
    element: <div>Visualização do Formulário</div>,
  },
  {
    path: "evento/:eventId",
    element: <div>Visualização do Evento</div>,
  },
];