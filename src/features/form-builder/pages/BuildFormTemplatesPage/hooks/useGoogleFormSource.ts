import { useEffect, useState } from "react";
import { useGoogleFormCreationPicker } from "@/features/form/hooks/google/useGoogleFormCreationPicker";
import { fetchGoogleFormByIdApi } from "@/resources/api/services/forms/googleForms.api";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import type { ApplyFormSource } from "../components/ApplyFormSourcePanel";

// Escolhe UM Google Form (conecta na primeira vez, depois Picker) e o converte numa origem para o painel de aplicação.
// Só seções, título e descrição: tema e configurações do Google não têm equivalente no nosso form.
export const useGoogleFormSource = () => {
  const picker = useGoogleFormCreationPicker();
  const { pickedForm, clearPicked, googleAuth } = picker;
  const [source, setSource] = useState<ApplyFormSource | null>(null);
  const [isFetching, setIsFetching] = useState(false);
  const { error } = useRequestToast();

  useEffect(() => {
    if (!pickedForm || !googleAuth.accessToken) return;
    const { id, name } = pickedForm;
    clearPicked();
    setIsFetching(true);
    fetchGoogleFormByIdApi(id, googleAuth.accessToken)
      .then((form) =>
        setSource({
          kind: "google",
          title: form.title || name,
          sections: form.sections ?? [],
          header: { title: form.header?.title || form.title || name, description: form.header?.description },
        }),
      )
      .catch(() => error("Não foi possível carregar o formulário do Google."))
      .finally(() => setIsFetching(false));
  }, [pickedForm, googleAuth.accessToken, clearPicked, error]);

  return {
    source,
    clearSource: () => setSource(null),
    pickGoogleForm: picker.connectAndPick,
    isBusy: picker.isGooglePickerBusy || isFetching,
  };
};
