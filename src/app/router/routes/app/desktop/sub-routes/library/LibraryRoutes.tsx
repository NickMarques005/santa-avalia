import { RouteObject } from "react-router-dom";
import TemplatesRoutes from "./templates/TemplateRoutes";
import ReportsRoutes from "./reports/ReportRoutes";
import FormRoutes from "./forms/FormRoutes";

export const LibraryRoutes: RouteObject[] = [
  ...FormRoutes,        // Rotas de Formulários
  ...ReportsRoutes,     // Rotas de Relatórios
  ...TemplatesRoutes    // Rotas de Templates
];
