import { useCurrentBuildForm } from "@/features/form-builder/contexts/CurrentBuildFormContext";
import { isFormStructureLocked } from "@/features/form/helpers/isFormStructureLocked.helper";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { isFormEditorRole } from "@/shared/utils/permissions/formEditorRole";

// true quando o form aberto no construtor está publicado/arquivado — a estrutura fica somente leitura. Com uma
// REVISÃO aberta (form publicado editado durante o evento) o builder edita o rascunho, então volta a ser editável.
// Sem permissão de editar formulários no evento (o servidor Yjs avisa na conexão) ou com cargo de Avaliador,
// fica sempre somente leitura.
export const useIsFormStructureLocked = (): boolean => {
  const { currentForm } = useCurrentBuildForm();
  const canEditStructure = useFormBuilderStore((state) => state.ui.canEditStructure);
  const { user } = useUser();
  if (!canEditStructure || !isFormEditorRole(user?.role)) return true;
  return isFormStructureLocked(currentForm?.status) && !currentForm?.revisionState;
};
