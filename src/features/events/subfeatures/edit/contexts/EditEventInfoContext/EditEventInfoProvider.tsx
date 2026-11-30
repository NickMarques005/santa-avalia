import React, { useCallback, useMemo, useState } from "react";
import { useForm, Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LuUndo2 } from "react-icons/lu";
import {
  EditEventInfoFormValues,
  editEventInfoSchema,
} from "@/features/events/constants/editEventInfoSchema";
import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import { useEventManagementPermissions } from "@/features/events/hooks/useEventManagementPermissions";
import { mapEventToEditFormValues } from "@/features/events/helpers/mapEventToEditFormValues";
import { useConfirmAction } from "@/shared/hooks/confirmation/useConfirmAction";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel";
import { useImageHandling } from "@/shared/hooks/ui/image/useImageHandling";
import { EditEventInfoContext } from "./EditEventInfoContext";
import { EditEventInfoContextValue, EditEventInfoProviderProps } from "./types";

const BLANK_FORM_VALUES: EditEventInfoFormValues = {
  name: "",
  shortDescription: "",
  imageUrl: "",
  imageId: "",
  description: "",
  locationName: "",
  address: "",
  latitude: null,
  longitude: null,
  period: { slots: [] },
};

export const EditEventInfoProvider: React.FC<EditEventInfoProviderProps> = ({
  children,
}) => {
  const { currentEvent } = useCurrentEditEvent();
  const [isOpen, setIsOpen] = useState(false);
  const { canEditEvent } = useEventManagementPermissions(currentEvent?.event);

  const methods = useForm<EditEventInfoFormValues>({
    defaultValues: BLANK_FORM_VALUES,
    mode: "onChange",
    reValidateMode: "onChange",
    resolver: zodResolver(
      editEventInfoSchema,
    ) as unknown as Resolver<EditEventInfoFormValues>,
  });

  const { confirmAndRun, confirmationProps } = useConfirmAction();

  // Imagem do evento — instanciado aqui (não em EditBasicInfoView) porque
  // esse provider não desmonta ao trocar de aba (EditBasicInfoView desmonta,
  // via key por view do BaseViewNavigation); manter o estado aqui evita
  // perder o preview de uma imagem já enviada ao navegar entre abas.
  const {
    previewUrl: imagePreviewUrl,
    uploading: imageUploading,
    handleSelectImage,
    handleRemoveImage,
    reset: resetImageHandling,
  } = useImageHandling({
    context: "event",
    initialUrl: null,
    initialImageId: null,
    onImageUpload: (url, imageId) => {
      methods.setValue("imageUrl", url, { shouldDirty: true, shouldValidate: true });
      methods.setValue("imageId", imageId, { shouldDirty: true });
    },
    onImageRemove: () => {
      methods.setValue("imageUrl", null, { shouldDirty: true, shouldValidate: true });
      methods.setValue("imageId", null, { shouldDirty: true });
    },
  });

  // reseta o form (e a imagem) pro estado mais recente do cache toda vez que
  // o painel abre — esse provider fica montado o tempo todo, diferente do Create
  const open = useCallback(() => {
    const event = currentEvent?.event;
    if (!event || !canEditEvent) return;
    methods.reset(mapEventToEditFormValues(event));
    resetImageHandling(event.image?.url ?? null, event.image?.imageId ?? null);
    setIsOpen(true);
  }, [currentEvent, canEditEvent, methods, resetImageHandling]);

  const close = useCallback(() => setIsOpen(false), []);

  const requestClose = useCallback(() => {
    if (!methods.formState.isDirty) {
      close();
      return;
    }
    void confirmAndRun(() => close(), {
      title: "Descartar alterações?",
      description: "Você tem alterações não salvas nas informações do evento. Deseja descartá-las?",
      confirmText: "Descartar",
      cancelText: "Continuar editando",
      danger: true,
      icon: LuUndo2,
    });
  }, [methods.formState.isDirty, confirmAndRun, close]);

  const value = useMemo<EditEventInfoContextValue>(
    () => ({
      methods,
      canEditEvent,
      isOpen,
      open,
      close,
      requestClose,
      hasUnsavedChanges: methods.formState.isDirty,
      imagePreviewUrl,
      imageUploading,
      handleSelectImage,
      handleRemoveImage,
    }),
    [
      methods,
      canEditEvent,
      isOpen,
      open,
      close,
      requestClose,
      imagePreviewUrl,
      imageUploading,
      handleSelectImage,
      handleRemoveImage,
    ],
  );

  return (
    <EditEventInfoContext.Provider value={value}>
      {children}
      <ConfirmationFloatingPanel {...confirmationProps} />
    </EditEventInfoContext.Provider>
  );
};

EditEventInfoProvider.displayName = "EditEventInfoProvider";
