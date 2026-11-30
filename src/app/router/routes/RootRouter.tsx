import { createBrowserRouter } from "react-router-dom";
import MainRoutes from "./main/MainRoutes";
import ErrorRoutes from "./error/ErrorRoutes";
import RootLayout from "./root";
import NotFoundErrorPage from "@/features/error/pages/NotFoundPage";
import GenericErrorPage from "@/features/error/pages/GenericErrorPage";
import AppRoutes from "./app/AppRoutes";
import AccessRoutes from "./access/AccessRoutes";
import DevRoutes from "./dev/DevRoutes";
import RouteLoadingFallback from "../route-components/RouteLoadingFallback";
import RouteProgressBar from "../route-components/RouteProgressBar";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    // Primeiro carregamento: as rotas lazy da URL ainda estão baixando; só a barra do topo aparece.
    hydrateFallbackElement: (
      <RouteLoadingFallback>
        <RouteProgressBar />
      </RouteLoadingFallback>
    ),
    errorElement: <GenericErrorPage />,
    children: [
      ...AppRoutes,
      ...MainRoutes,
      ...ErrorRoutes,
      ...AccessRoutes,
      ...DevRoutes,
      {
        path: "*",
        element: <NotFoundErrorPage />,
      },
    ],
  },
]);
