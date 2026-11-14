import { lazy } from "react";
import { RouteObject } from "react-router-dom";
import NotFoundErrorPage from "@/features/error/pages/NotFoundPage";
import { ExternalEvaluationPaths } from "@/features/external-evaluation/constants/externalEvaluationPaths";

const ExternalInvitePage = lazy(() => import("@/features/external-evaluation/pages/ExternalInvitePage"));
const ExternalEvaluationPage = lazy(() => import("@/features/external-evaluation/pages/ExternalEvaluationPage"));

// Magic link do avaliador externo — público, sem login e SEM o layout do app (quem chega aqui não tem conta nem menu).
// O backend gera `${FRONTEND_BASE_URL}/avaliar/{token}`.
const PublicEvaluationRoutes: RouteObject[] = [
  {
    path: ExternalEvaluationPaths.ROOT,
    errorElement: <NotFoundErrorPage />,
    children: [
      // /avaliar/:token — lista de projetos×formulários do convite
      { path: ExternalEvaluationPaths.INVITE, element: <ExternalInvitePage /> },
      // /avaliar/:token/:projectId/:formId — responder
      { path: ExternalEvaluationPaths.TARGET, element: <ExternalEvaluationPage /> },
    ],
  },
];

export default PublicEvaluationRoutes;
