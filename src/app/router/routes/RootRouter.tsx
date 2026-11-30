// routes/RootRouter.tsx
import { createBrowserRouter } from "react-router-dom";
import MainRoutes from "./main/MainRoutes";
import ErrorRoutes from "./error/ErrorRoutes";
import RootLayout from "./root";
import NotFoundErrorPage from "@/features/error/pages/NotFoundPage";
import GenericErrorPage from "@/features/error/pages/GenericErrorPage";
import AppRoutes from "./app/AppRoutes";
import AccessRoutes from "./access/AccessRoutes";
import DevRoutes from "./dev/DevRoutes";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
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
