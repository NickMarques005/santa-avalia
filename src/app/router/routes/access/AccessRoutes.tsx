import { RouteObject } from "react-router-dom";
import AwaitingApprovalPage from "@/features/access/pages/AwaitingApprovalPage";
import { AwaitingApprovalGuard } from "../protected/AwaitingApprovalGuard";
import AccessPaths from "@/shared/constants/paths/accessPaths";
import AccessStructure from "@/features/access/components/AccessStructure/AccessStructure";
import InactiveUserPage from "@/features/access/pages/InactiveUserPage";
import { InactiveUserGuard } from "../protected/InactiveUserGuard";

/**
 * Rotas de controle de acesso.
 */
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
        path: AccessPaths.INACTIVE_USER,
        element: (
          <InactiveUserGuard>
            <InactiveUserPage />
          </InactiveUserGuard>
        ),
      },
    ],
  },
];

export default AccessRoutes;
