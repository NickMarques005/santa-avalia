import { useState, useCallback } from "react";
import { Form } from "@/features/form/types/form.types";
import { FormWithSections } from "@/features/form-builder/types/form-builder-import.types";
import { fetchFormItemsForImportApi, fetchTemplateItemsForImportApi } from "@/resources/api/services/forms/formBuilder.api";
import { fetchGoogleFormByIdApi } from "@/resources/api/services/forms/googleForms.api";
import { FormSelectionOrigin } from "@/features/form-builder/types/form-builder-import.types";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";

export const useFormInsertion = (
  selectedFormIds: Map<string, FormSelectionOrigin>,
  googleAccessToken: string | null
) => {
  const [isInserting, setIsInserting] = useState(false);
  const [insertedForms, setInsertedForms] = useState<FormWithSections[]>([]);
  const { error: toastError } = useRequestToast();

  const insertSelectedForms = useCallback(async () => {
    if (selectedFormIds.size === 0) {
      console.warn("[FormInsertion] Nenhum formulário selecionado");
      return;
    }

    setIsInserting(true);

    try {
      const ownIds: string[] = [];
      const googleIds: string[] = [];
      const templateIds: string[] = [];
      selectedFormIds.forEach((origin, id) => {
        (origin === "google" ? googleIds : origin === "template" ? templateIds : ownIds).push(id);
      });

      // "own" (recentes/eventos) via GET forms/import-items — só os itens
      // (seções/conteúdo), nunca o form inteiro. Autorização (dono ou
      // membro do evento) é enforced no backend, na própria query.
      let ownForms: FormWithSections[] = [];
      if (ownIds.length > 0) {
        try {
          ownForms = await fetchFormItemsForImportApi(ownIds);
        } catch (error) {
          console.error("[FormInsertion] Erro ao buscar itens dos formulários próprios:", error);
          toastError(
            "Não foi possível carregar os itens de um ou mais formulários selecionados."
          );
        }
      }

      let templateForms: FormWithSections[] = [];
      if (templateIds.length > 0) {
        try {
          templateForms = await fetchTemplateItemsForImportApi(templateIds);
        } catch (error) {
          console.error("[FormInsertion] Erro ao buscar itens dos templates:", error);
          toastError("Não foi possível carregar os itens de um ou mais templates selecionados.");
        }
      }

      // "google" via endpoint real, um por um em paralelo. allSettled (não
      // all): um Google Form que falhar não deve derrubar os outros
      // selecionados, sejam google ou own.
      let googleForms: Form[] = [];
      if (googleIds.length > 0) {
        if (!googleAccessToken) {
          toastError("Conexão com o Google Forms expirou — reconecte e tente novamente.");
        } else {
          const results = await Promise.allSettled(
            googleIds.map((id) => fetchGoogleFormByIdApi(id, googleAccessToken))
          );
          const failedCount = results.filter((r) => r.status === "rejected").length;
          if (failedCount > 0) {
            results.forEach((r, index) => {
              if (r.status === "rejected") {
                const reason = r.reason;
                console.error("[FormInsertion] Falha ao importar Google Form", {
                  formId: googleIds[index],
                  message: reason instanceof Error ? reason.message : reason,
                  status: reason?.status,
                  code: reason?.code,
                  data: reason?.data,
                });
              }
            });
            toastError(
              failedCount === 1
                ? "1 formulário do Google não pôde ser importado."
                : `${failedCount} formulários do Google não puderam ser importados.`
            );
          }
          googleForms = results
            .filter((r): r is PromiseFulfilledResult<Form> => r.status === "fulfilled")
            .map((r) => r.value);

          const emptyGoogleForms = googleForms.filter(
            (form) => !form.sections.some((section) => section.content.length > 0)
          );
          if (emptyGoogleForms.length > 0) {
            console.warn("[FormInsertion] Google Form importado sem conteúdo", {
              formIds: emptyGoogleForms.map((form) => form.id),
            });
          }
        }
      }

      // Form (Google) satisfaz FormWithSections estruturalmente (id/title/
      // type/sections + campos extras que o restante do fluxo ignora).
      const completeForms: FormWithSections[] = [...ownForms, ...templateForms, ...googleForms];

      if (completeForms.length === 0) {
        console.error("[FormInsertion] Nenhum formulário encontrado");
        return;
      }

      setInsertedForms(completeForms);

      window.dispatchEvent(
        new CustomEvent("open-import-questions-sidebar", {
          detail: { forms: completeForms },
        })
      );
    } catch (error) {
      console.error("[FormInsertion] Erro ao inserir formulários:", error);
      toastError("Não foi possível importar os formulários selecionados.");
    } finally {
      setIsInserting(false);
    }
  }, [selectedFormIds, googleAccessToken, toastError]);

  const clearInsertedForms = useCallback(() => {
    setInsertedForms([]);
  }, []);

  return {
    isInserting,
    insertedForms,
    insertSelectedForms,
    clearInsertedForms,
  };
};
