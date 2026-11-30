import { lazy } from "react";
import { RouteObject } from "react-router-dom";
import AccessPaths from "@/shared/constants/paths/accessPaths";
import { ReactivationRequestGuard } from "../protected/ReactivationRequestGuard";

const AwaitingApprovalPage = lazy(() => import("@/features/access/pages/AwaitingApprovalPage"));
const AccessStructure = lazy(() => import("@/features/access/components/AccessStructure/AccessStructure"));
const ReactivationRequestPage = lazy(() => import("@/features/access/pages/ReactivationRequestPage"));
const ReactivationConfirmPage = lazy(() => import("@/features/access/pages/ReactivationConfirmPage"));

const AccessRoutes: RouteObject[] = [
  {
    element: <AccessStructure />,
    children: [
      {
        path: AccessPaths.AWAITING_APPROVAL,
        element: <AwaitingApprovalPage />,
      },
      {
        // Etapa 1 — envia identifier para receber email com link
        path: AccessPaths.REACTIVATION_REQUEST,
        element: (
          <ReactivationRequestGuard>
            <ReactivationRequestPage />
          </ReactivationRequestGuard>
        ),
      },
      {
        // Etapa 2 — token válido, coleta justificativa e confirma
        path: AccessPaths.REACTIVATION_CONFIRM,
        element: <ReactivationConfirmPage />,
      },
    ],
  },
];

export default AccessRoutes;
