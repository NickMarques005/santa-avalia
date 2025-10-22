import { RouteObject } from "react-router-dom";
import TemplatesRoutes from "./templates/TemplateRoutes";
import FilesRoutes from "./files/FileRoutes";
import ReportsRoutes from "./reports/ReportRoutes";

export const LibraryRoutes: RouteObject[] = [
  ...ReportsRoutes,     // Rotas de Relatórios
  ...TemplatesRoutes,   // Rotas de Templates
  ...FilesRoutes        // Rotas de Arquivos
];
