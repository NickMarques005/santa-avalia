import { useCurrentBuildForm } from "@/features/form-builder/contexts/CurrentBuildFormContext";
import { isFormStructureLocked } from "@/features/form/helpers/isFormStructureLocked.helper";

// true quando o form aberto no construtor está publicado/arquivado — a estrutura fica somente leitura.
export const useIsFormStructureLocked = (): boolean => {
  const { currentForm } = useCurrentBuildForm();
  return isFormStructureLocked(currentForm?.status);
};
