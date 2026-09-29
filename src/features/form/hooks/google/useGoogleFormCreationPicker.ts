import { useCallback, useState } from "react";
import { useGoogleFormsAuthentication } from "@/shared/hooks/google/useGoogleFormsAuthentication";
import { useGoogleFormsPicker } from "@/shared/hooks/google/useGoogleFormsPicker";
import { extractGoogleFormId } from "@/features/google-forms/utils/extractGoogleFormId";
import { PickedGoogleForm } from "@/features/google-forms/types/google-picker.types";
import { GoogleAuthState } from "@/features/google-forms/types/google-auth.types";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";

// Variante de seleção ÚNICA de `useGoogleFormsIntegration` (form-builder,
// import de questões pra um form já aberto): aqui o form escolhido
// SUBSTITUI o anterior em vez de acumular, porque o resultado vira UM
// formulário novo — não uma lista de itens pra importar.
export const useGoogleFormCreationPicker = () => {
  const auth = useGoogleFormsAuthentication();
  const picker = useGoogleFormsPicker();
  const [pickedForm, setPickedForm] = useState<PickedGoogleForm | null>(null);
  const { error: toastError } = useRequestToast();

  const ensureConnected = useCallback(async (): Promise<string> => {
    return auth.accessToken ?? (await auth.connect());
  }, [auth]);

  const connectAndPick = useCallback(async (): Promise<void> => {
    try {
      const token = await ensureConnected();
      const [picked] = await picker.openPicker(token, false);
      if (picked) setPickedForm(picked);
    } catch {
      toastError("Não foi possível conectar/selecionar no Google Forms.");
    }
  }, [ensureConnected, picker, toastError]);

  const pasteLink = useCallback(
    async (urlOrId: string): Promise<void> => {
      const formId = extractGoogleFormId(urlOrId);
      if (!formId) {
        toastError("Link ou ID do Google Forms inválido.");
        return;
      }
      try {
        const token = await ensureConnected();
        const [picked] = await picker.openPickerForFileId(token, formId);
        if (picked) setPickedForm(picked);
      } catch {
        toastError("Não foi possível abrir o formulário informado.");
      }
    },
    [ensureConnected, picker, toastError]
  );

  const clearPicked = useCallback(() => setPickedForm(null), []);

  const disconnectGoogle = useCallback(() => {
    auth.disconnect();
    setPickedForm(null);
  }, [auth]);

  const googleAuth: GoogleAuthState = {
    isAuthenticated: auth.isAuthenticated,
    accessToken: auth.accessToken,
  };

  return {
    googleAuth,
    isAuthenticating: auth.isAuthenticating,
    isGooglePickerBusy: auth.isAuthenticating || picker.isPickerLoading,
    pickedForm,
    connectAndPick,
    pasteLink,
    clearPicked,
    disconnectGoogle,
  };
};

export default useGoogleFormCreationPicker;
