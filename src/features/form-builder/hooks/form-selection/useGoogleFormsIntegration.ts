import { useCallback, useState } from "react";
import { useGoogleFormsAuthentication } from "@/shared/hooks/google/useGoogleFormsAuthentication";
import { useGoogleFormsPicker } from "@/shared/hooks/google/useGoogleFormsPicker";
import { extractGoogleFormId } from "@/features/google-forms/utils/extractGoogleFormId";
import { PickedGoogleForm } from "@/features/google-forms/types/google-picker.types";
import { GoogleAuthState } from "@/features/google-forms/types/google-auth.types";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";

export const useGoogleFormsIntegration = () => {
  const auth = useGoogleFormsAuthentication();
  const picker = useGoogleFormsPicker();
  const [pickedForms, setPickedForms] = useState<PickedGoogleForm[]>([]);
  const { error: toastError } = useRequestToast();

  const mergeUnique = (prev: PickedGoogleForm[], added: PickedGoogleForm[]) => {
    if (added.length === 0) return prev;
    const ids = new Set(prev.map((f) => f.id));
    const newly = added.filter((f) => !ids.has(f.id));
    return newly.length ? [...prev, ...newly] : prev;
  };

  const ensureConnected = useCallback(async (): Promise<string> => {
    return auth.accessToken ?? (await auth.connect());
  }, [auth]);

  const connectAndPick = useCallback(async (): Promise<PickedGoogleForm[]> => {
    try {
      const token = await ensureConnected();
      const picked = await picker.openPicker(token);
      setPickedForms((prev) => mergeUnique(prev, picked));
      return picked;
    } catch {
      toastError("Não foi possível conectar/selecionar no Google Forms.");
      return [];
    }
  }, [ensureConnected, picker, toastError]);

  const pasteLink = useCallback(
    async (urlOrId: string): Promise<PickedGoogleForm[]> => {
      const formId = extractGoogleFormId(urlOrId);
      if (!formId) {
        toastError("Link ou ID do Google Forms inválido.");
        return [];
      }
      try {
        const token = await ensureConnected();
        const picked = await picker.openPickerForFileId(token, formId);
        setPickedForms((prev) => mergeUnique(prev, picked));
        return picked;
      } catch {
        toastError("Não foi possível abrir o formulário informado.");
        return [];
      }
    },
    [ensureConnected, picker, toastError]
  );

  const removePicked = useCallback((id: string) => {
    setPickedForms((prev) => prev.filter((f) => f.id !== id));
  }, []);

  const disconnectGoogle = useCallback(() => {
    auth.disconnect();
    setPickedForms([]);
  }, [auth]);

  const googleAuth: GoogleAuthState = {
    isAuthenticated: auth.isAuthenticated,
    accessToken: auth.accessToken,
  };

  return {
    googleAuth,
    isAuthenticating: auth.isAuthenticating,
    isGooglePickerBusy: auth.isAuthenticating || picker.isPickerLoading,
    pickedForms,
    connectAndPick,
    pasteLink,
    removePicked,
    disconnectGoogle,
  };
};
