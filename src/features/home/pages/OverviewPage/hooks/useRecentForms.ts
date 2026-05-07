import { recentFormsMock } from "@/shared/mocks/formProjectMockData";
import { RecentFormItemData } from "@/shared/types/features/form/form.item.types";
import { useState, useEffect } from "react";

interface UseRecentFormsReturn {
    forms: RecentFormItemData[];
    isLoading: boolean;
}

/**
 * Busca os últimos formulários editados pelo usuário autenticado.
 * Substituir mock por: GET /forms/recent
 */
export function useRecentForms(): UseRecentFormsReturn {
    const [forms, setForms] = useState<RecentFormItemData[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        Promise.resolve(recentFormsMock).then((data) => {
            setForms(data);
            setIsLoading(false);
        });
    }, []);

    return { forms, isLoading };
}