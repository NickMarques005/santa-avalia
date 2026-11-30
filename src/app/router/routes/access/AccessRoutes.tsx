import { lazyPage } from "@/app/router/helpers/lazyPage";
import { RouteObject } from "react-router-dom";
import AccessPaths from "@/shared/constants/paths/accessPaths";
import { ReactivationRequestGuard } from "../protected/ReactivationRequestGuard";

const AccessRoutes: RouteObject[] = [
  {
    lazy: lazyPage(() => import("@/features/access/components/AccessStructure/AccessStructure")),
    children: [
      {
        path: AccessPaths.AWAITING_APPROVAL,
        lazy: lazyPage(() => import("@/features/access/pages/AwaitingApprovalPage")),
      },
      {
        // Etapa 1 — envia identifier para receber email com link
        path: AccessPaths.REACTIVATION_REQUEST,
        lazy: lazyPage(() => import("@/features/access/pages/ReactivationRequestPage"), {
          render: (ReactivationRequestPage) => (
            <ReactivationRequestGuard>
              <ReactivationRequestPage />
            </ReactivationRequestGuard>
          ),
        }),
      },
      {
        // Etapa 2 — token válido, coleta justificativa e confirma
        path: AccessPaths.REACTIVATION_CONFIRM,
        lazy: lazyPage(() => import("@/features/access/pages/ReactivationConfirmPage")),
      },
    ],
  },
];

export default AccessRoutes;
