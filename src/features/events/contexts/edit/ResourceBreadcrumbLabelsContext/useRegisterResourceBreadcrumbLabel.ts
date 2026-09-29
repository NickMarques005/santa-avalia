import { useEffect } from "react";
import { useResourceBreadcrumbLabels } from "./useResourceBreadcrumbLabels";

// Centraliza o padrão repetido nas páginas de detalhe (disciplina, projeto,
// form, ...): assim que o nome real do recurso chega, substitui o id cru
// que aparece no breadcrumb enquanto a rota só tem o segmento da URL pra
// mostrar.
export const useRegisterResourceBreadcrumbLabel = (
  id: string | null | undefined,
  name: string | null | undefined,
) => {
  const { setLabel } = useResourceBreadcrumbLabels();

  useEffect(() => {
    if (id && name) {
      setLabel(id, name);
    }
  }, [id, name, setLabel]);
};
