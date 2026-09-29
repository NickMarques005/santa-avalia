import { ReactNode, useEffect, useMemo } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { FormGlobalSettingsContext } from "./FormGlobalSettingsContext";
import { useGetFormGlobalSettings } from "@/features/settings/services/form-builder/getFormGlobalSettings";
import { useUpdateFormGlobalSettings } from "@/features/settings/services/form-builder/updateFormGlobalSettings";
import { setDefaultQuestionsRequiredCache } from "@/app/stores/form-builder/helpers/formGlobalSettingsCache.helpers";

const QUERY_KEY = ["settings", "form-global-settings"];

/**
 * Sessão-escopo (montado uma vez em `AppProviderGroup`, não por form aberto)
 * — o GET já auto-provisiona defaults no backend na primeira leitura de cada
 * usuário (ver `formGlobalSettings.repository.ts`, `getOrCreate`), então não
 * há um passo explícito de "criar se não existir" aqui, só o fetch normal.
 */
export const FormGlobalSettingsProvider = ({ children }: { children: ReactNode }) => {
  const queryClient = useQueryClient();
  const { data, isLoading } = useGetFormGlobalSettings();
  const updateMutation = useUpdateFormGlobalSettings();

  // Cache module-level fora do React, lido por `content.slice.ts` na hora de
  // criar uma nova questão (ver `formGlobalSettingsCache.helpers.ts`).
  useEffect(() => {
    if (data?.data) {
      setDefaultQuestionsRequiredCache(data.data.defaultQuestionsRequired);
    }
  }, [data?.data]);

  const value = useMemo(
    () => ({
      settings: data?.data ?? null,
      isLoading,
      isUpdating: updateMutation.isPending,
      updateSettings: (values: Parameters<typeof updateMutation.mutate>[0]) => {
        updateMutation.mutate(values, {
          onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: QUERY_KEY });
          },
        });
      },
    }),
    [data?.data, isLoading, updateMutation, queryClient],
  );

  return (
    <FormGlobalSettingsContext.Provider value={value}>
      {children}
    </FormGlobalSettingsContext.Provider>
  );
};

FormGlobalSettingsProvider.displayName = "FormGlobalSettingsProvider";
