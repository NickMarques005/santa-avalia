import { lazyPage } from "@/app/router/helpers/lazyPage";
import { RouteObject } from "react-router-dom";
import { CompleteDocumentationPaths } from "@/shared/constants/paths/main/documentationPaths";
import NotFoundErrorPage from "@/features/error/pages/NotFoundPage";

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
    lazy: lazyPage(() => import("@/features/documentation/components/DocumentationLayout")),
    errorElement: <NotFoundErrorPage />,
    children: [
      {
        path: "*",
        lazy: lazyPage(() => import("@/features/documentation/pages/DocumentationPage/DocumentationPage")),
      },
      // /documentacao sem slug  DocPage redireciona para /overview
      {
        index: true,
        lazy: lazyPage(() => import("@/features/documentation/pages/DocumentationPage/DocumentationPage")),
      },
    ],
  }
];

export default DocumentationRoutes;