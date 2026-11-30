import { lazy } from "react";
import { RouteObject } from "react-router-dom";
import { CompleteDocumentationPaths } from "@/shared/constants/paths/main/documentationPaths";
import NotFoundErrorPage from "@/features/error/pages/NotFoundPage";

const DocumentationLayout = lazy(() => import("@/features/documentation/components/DocumentationLayout"));
const DocumentationPage = lazy(() => import("@/features/documentation/pages/DocumentationPage/DocumentationPage"));

/**
 * DocumentationRoutes
 *
 * Toda a documentação é servida por UMA única rota dinâmica.
 * O slug capturado pelo wildcard (*) determina qual .md carregar.
 *
 * /documentacao/overview              -  DocPage (slug: "overview")
 * /documentacao/eventos               -  DocPage (slug: "eventos")
 * /documentacao/eventos/formularios   -  DocPage (slug: "eventos/formularios")
 * /documentacao/qualquer/coisa        -  DocPage (notFound)
 *
 * Para adicionar um novo tópico: crie o .md + adicione no docConfig.ts.
 * Nenhuma alteração de rota necessária.
 */
const DocumentationRoutes: RouteObject[] = [
  {
    path: CompleteDocumentationPaths.ROOT,
    element: <DocumentationLayout />,
    errorElement: <NotFoundErrorPage />,
    children: [
      {
        path: "*",
        element: <DocumentationPage />,
      },
      // /documentacao sem slug  DocPage redireciona para /overview
      {
        index: true,
        element: <DocumentationPage />,
      },
    ],
  }
];

export default DocumentationRoutes;