import { createBrowserRouter } from "react-router-dom";
import MainRoutes from "./main/MainRoutes";
import ErrorRoutes from "./error/ErrorRoutes";
import RootLayout from "./root";
import NotFoundErrorPage from "@/features/error/pages/NotFoundPage";
import GenericErrorPage from "@/features/error/pages/GenericErrorPage";
import AppRoutes from "./app/AppRoutes";
import AccessRoutes from "./access/AccessRoutes";

export const useRootRouter = () => {
  const appRoutes = AppRoutes;
  const mainRoutes = MainRoutes;
  const errorRoutes = ErrorRoutes;
  const accessRoutes = AccessRoutes;

  return createBrowserRouter([
    {
      path: "/",
      element: <RootLayout />,
      errorElement: <GenericErrorPage />,
      children: [
        ...appRoutes,
        ...mainRoutes,
        ...errorRoutes,
        ...accessRoutes,
        {
          path: "*",
          element: <NotFoundErrorPage />, // Rota para caminhos inexistentes
        },
      ],
    },
  ]);
};
