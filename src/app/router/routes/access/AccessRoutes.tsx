import { RouteObject } from "react-router-dom";
import AwaitingApprovalPage from "@/features/access/pages/AwaitingApprovalPage";
import { AwaitingApprovalGuard } from "../protected/AwaitingApprovalGuard";
import AccessPaths from "@/shared/constants/paths/accessPaths";
import AccessStructure from "@/features/access/components/AccessStructure/AccessStructure";
import ReactivationRequestPage from "@/features/access/pages/ReactivationRequestPage";
import { ReactivationRequestGuard } from "../protected/ReactivationRequestGuard";
import ReactivationConfirmPage from "@/features/access/pages/ReactivationConfirmPage";

const AccessRoutes: RouteObject[] = [
  {
    element: <AccessStructure />,
    children: [
      {
        path: AccessPaths.AWAITING_APPROVAL,
        element: (
          <AwaitingApprovalGuard>
            <AwaitingApprovalPage />
          </AwaitingApprovalGuard>
        ),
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
