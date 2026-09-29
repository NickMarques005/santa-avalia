// useRecentFormActions.ts — ações de não-dono pro RecentFormMiniCard
// ("Editados recentemente" é global, então boa parte dos itens não são do
// usuário atual). Mesma lógica de ViewFormStructure.tsx (Compartilhar/Criar
// formulário a partir dele/Criar template a partir dele), só que aqui o
// usuário nunca está "na página do form" — o link de compartilhar precisa
// ser montado a partir do id, não de window.location.href (RDN-3O).
import { useCallback } from "react";
import { LuFilePlus2, LuLayoutTemplate } from "react-icons/lu";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { useDuplicateFormIntoMine } from "@/features/form/services/useDuplicateFormIntoMine.api";
import { useCreateTemplateFromForm } from "@/features/form/services/useCreateTemplateFromForm.api";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useConfirmAction } from "@/shared/hooks/confirmation/useConfirmAction";
import { CompleteBuildFormPaths } from "@/shared/constants/paths/app/form-builder/buildFormSubPaths";
import type { RecentFormItemData } from "@/features/form/types/form.item.types";

function extractErrorMessage(error: unknown, fallback: string): string {
  return error instanceof Error && error.message ? error.message : fallback;
}

export function useRecentFormActions() {
  const { user } = useUser();
  const { success, error } = useRequestToast();
  const duplicateMutation = useDuplicateFormIntoMine();
  const templateMutation = useCreateTemplateFromForm();
  const { confirmAndRun, confirmationProps } = useConfirmAction();

  const isOwnedByCurrentUser = useCallback(
    (item: RecentFormItemData) => !!user && item.createdBy?.id === user.id,
    [user],
  );

  const selectAction = useCallback(
    async (value: string, item: RecentFormItemData) => {
      switch (value) {
        case "share": {
          const path = CompleteBuildFormPaths.ROOT.replace(":id", item.formId);
          try {
            await navigator.clipboard.writeText(`${window.location.origin}${path}`);
            success(`O link de ${item.title} foi copiado para a área de transferência`, "Link copiado com sucesso");
          } catch {
            error("Não foi possível copiar o link.");
          }
          break;
        }
        case "create-form-from-it":
          await confirmAndRun(
            async () => {
              try {
                await duplicateMutation.mutateAsync({ formId: item.formId });
                success(`${item.title} foi adicionado à sua biblioteca`, "Formulário criado com sucesso");
              } catch (e) {
                error(extractErrorMessage(e, "Não foi possível criar o formulário a partir dele."));
              }
            },
            {
              title: "Criar formulário a partir dele?",
              description: `Cria uma cópia independente de "${item.title}" na sua biblioteca — o formulário original não é alterado.`,
              confirmText: "Criar formulário",
              cancelText: "Cancelar",
              danger: false,
              icon: LuFilePlus2,
            },
          );
          break;
        case "create-template-from-it":
          await confirmAndRun(
            async () => {
              try {
                await templateMutation.mutateAsync({ formId: item.formId });
                success(`O template foi criado a partir de ${item.title}`, "Template criado com sucesso");
              } catch (e) {
                error(extractErrorMessage(e, "Não foi possível criar o template a partir dele."));
              }
            },
            {
              title: "Criar template a partir dele?",
              description: `Cria um template a partir de "${item.title}" na sua biblioteca de templates.`,
              confirmText: "Criar template",
              cancelText: "Cancelar",
              danger: false,
              icon: LuLayoutTemplate,
            },
          );
          break;
        default:
          break;
      }
    },
    [duplicateMutation, templateMutation, success, error, confirmAndRun],
  );

  return { isOwnedByCurrentUser, selectAction, confirmationProps };
}

export default useRecentFormActions;
