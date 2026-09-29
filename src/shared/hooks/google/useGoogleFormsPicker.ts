import { useCallback, useRef, useState } from "react";
import { loadScript } from "@/shared/utils/dom/loadScript";
import {
  GAPI_SCRIPT_SRC,
  GOOGLE_CLOUD_PROJECT_NUMBER,
  GOOGLE_PICKER_API_KEY,
} from "@/resources/google/GoogleFormsConfig";
import { PickedGoogleForm } from "@/features/google-forms/types/google-picker.types";

export interface UseGoogleFormsPickerResult {
  openPicker: (accessToken: string, multiselect?: boolean) => Promise<PickedGoogleForm[]>;
  openPickerForFileId: (accessToken: string, formId: string) => Promise<PickedGoogleForm[]>;
  isPickerLoading: boolean;
}

// drive.file só concede acesso a um arquivo quando o usuário o seleciona
// explicitamente aqui dentro (ou quando o próprio app cria o arquivo) — não
// existe forma de acessar um form existente só sabendo o ID sem esse clique
// de seleção (RDN "Importacao e Exportacao Google Forms", decisão 3).
export const useGoogleFormsPicker = (): UseGoogleFormsPickerResult => {
  const [isPickerLoading, setIsPickerLoading] = useState(false);
  const pickerReadyRef = useRef<Promise<void> | null>(null);

  const ensurePickerLoaded = useCallback((): Promise<void> => {
    if (!pickerReadyRef.current) {
      pickerReadyRef.current = loadScript(GAPI_SCRIPT_SRC).then(
        () =>
          new Promise<void>((resolve, reject) => {
            window.gapi!.load("picker", {
              callback: resolve,
              onerror: () => reject(new Error("Falha ao carregar o Google Picker")),
            });
          })
      );
    }
    return pickerReadyRef.current;
  }, []);

  const buildAndShow = useCallback(
    (
      accessToken: string,
      view: GooglePickerView,
      multiselect: boolean = true,
    ): Promise<PickedGoogleForm[]> => {
      return new Promise((resolve, reject) => {
        try {
          const picker = window.google!.picker;
          const builder = new picker.PickerBuilder().addView(view);
          if (multiselect) {
            builder.enableFeature(picker.Feature.MULTISELECT_ENABLED);
          }
          builder
            .setOAuthToken(accessToken)
            .setDeveloperKey(GOOGLE_PICKER_API_KEY)
            .setAppId(GOOGLE_CLOUD_PROJECT_NUMBER)
            .setCallback((data) => {
              if (data.action === picker.Action.PICKED) {
                resolve(
                  (data.docs ?? []).map((doc) => ({
                    id: doc.id,
                    name: doc.name,
                    thumbnailUrl: doc.thumbnails?.[0]?.url,
                  }))
                );
              } else if (data.action === picker.Action.CANCEL) {
                resolve([]);
              }
            })
            .build()
            .setVisible(true);
        } catch (error) {
          reject(error);
        }
      });
    },
    []
  );

  const openPicker = useCallback(
    async (accessToken: string, multiselect: boolean = true): Promise<PickedGoogleForm[]> => {
      setIsPickerLoading(true);
      try {
        await ensurePickerLoaded();
        const view = new window.google!.picker.DocsView(window.google!.picker.ViewId.FORMS);
        return await buildAndShow(accessToken, view, multiselect);
      } finally {
        setIsPickerLoading(false);
      }
    },
    [ensurePickerLoaded, buildAndShow]
  );

  const openPickerForFileId = useCallback(
    async (accessToken: string, formId: string): Promise<PickedGoogleForm[]> => {
      setIsPickerLoading(true);
      try {
        await ensurePickerLoaded();
        const view = new window.google!.picker.DocsView(window.google!.picker.ViewId.FORMS);
        view.setFileIds?.([formId]);
        return await buildAndShow(accessToken, view);
      } finally {
        setIsPickerLoading(false);
      }
    },
    [ensurePickerLoaded, buildAndShow]
  );

  return { openPicker, openPickerForFileId, isPickerLoading };
};
