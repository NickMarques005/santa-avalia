import { ActivityEntityType } from "@/types/features/activity-feed/ActivityFeedTypes";
import { useNavigate } from "react-router-dom";

export const useActivityFeedRedirect = () => {
    const navigate = useNavigate();

    const getRouteFromActivity = (entityType: ActivityEntityType, entityId: string) => {
        switch (entityType) {
            case "project":
                return `/app/desktop/eventos/meus-eventos/${entityId}`;
            case "event":
                return `/app/desktop/eventos/meus-eventos/${entityId}`;
            case "manage-user":
                return `/app/desktop/admin/gerenciar-usuários/${entityId}`;
            case "evaluation":
                return `/app/desktop/eventos/minhas-avaliações/${entityId}`;
            case "settings":
                return `/configurações`;
            default:
                console.error("Houve um erro inesperado de redirectionamento: A configuração de redirect é inválida");
                return "/";
        }
    };

    /**
    * Realiza a navegação programática para a rota da atividade.
    */
    const redirectToActivity = (entityType: ActivityEntityType, entityId: string) => {
        const route = getRouteFromActivity(entityType, entityId);
        navigate(route);
    };

    return {
        getRouteFromActivity,
        redirectToActivity,
    };
};