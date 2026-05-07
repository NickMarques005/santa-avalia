import { assignedProjectsMock } from "@/shared/mocks/formProjectMockData";
import { AssignedProjectItemData } from "@/shared/types/features/project/project.item.types";
import { useState, useEffect } from "react";

interface UseAssignedProjectsReturn {
    projects: AssignedProjectItemData[];
    isLoading: boolean;
}

/**
 * Busca os projetos atribuídos ao usuário autenticado.
 *
 * Para avaliador: projetos atribuídos a ele para avaliar.
 * Para admin/gerente: todos os projetos do evento ativo.
 *
 * Substituir mock por: GET /projects/assigned
 */
export function useAssignedProjects(): UseAssignedProjectsReturn {
    const [projects, setProjects] = useState<AssignedProjectItemData[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        Promise.resolve(assignedProjectsMock).then((data) => {
            setProjects(data);
            setIsLoading(false);
        });
    }, []);

    return { projects, isLoading };
}