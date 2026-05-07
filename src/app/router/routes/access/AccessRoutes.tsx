import { RouteObject } from "react-router-dom";
import AwaitingApprovalPage from "@/features/access/pages/AwaitingApprovalPage";
import { AwaitingApprovalGuard } from "../protected/AwaitingApprovalGuard";
import AccessPaths from "@/shared/constants/paths/accessPaths";

/**
 * Rotas de controle de acesso.
 *
 * Diferente das rotas de erro (situações inesperadas), estas rotas fazem parte
 * do fluxo legítimo de acesso ao app — estados previstos para certos usuários.
 */
const AccessRoutes: RouteObject[] = [
    {
        path: AccessPaths.AWAITING_APPROVAL,
        element: (
            <AwaitingApprovalGuard>
                <AwaitingApprovalPage />
            </AwaitingApprovalGuard>
        ),
    },
];

export default AccessRoutes;