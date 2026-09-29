import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useState,
} from "react";
import { useForm, FormProvider, Resolver, useFormState } from "react-hook-form";
import {
  CreateEventFormValues,
  createEventSchema,
} from "@/features/events/constants/createEventSchema";
import { CreateEventFormContextValue } from "./types";
import { CreateEventFormContext } from "./CreateEventFormContext";
import { EventMember } from "@/features/events/types/event.types";
import { zodResolver } from "@hookform/resolvers/zod";
import { DefaultEventForm } from "@/features/events/constants/defaultEventForm";
import { useCancelEventCreationBehavior } from "../../subfeatures/workspace/my-events/hooks/useCancelCreationEventBehavior";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { useImageHandling } from "@/shared/hooks/ui/image/useImageHandling";

export type CreateEventProviderHandle = {
  // solicitação de fechamento — pode abrir modal de confirmação se houver alterações
  handleRequestClose: () => void;
  // chamado após a animação de saída do painel terminar (onExitComplete)
  handleExited: () => void;
  // fecha o painel imediatamente sem confirmação
  performCloseDirectly: () => void;
};

export type CreateEventFormProviderProps = {
  // valores iniciais opcionais para pré-preencher o formulário
  initialValues?: Partial<CreateEventFormValues>;
  // callback que altera o estado isOpen no pai (fecha o painel)
  onClose?: () => void;
  children?: React.ReactNode;
};

export const CreateEventFormProvider = forwardRef<
  CreateEventProviderHandle,
  CreateEventFormProviderProps
>(({ initialValues = {}, onClose, children }, ref) => {
  const { user } = useUser();

  // Monta os defaultValues de forma síncrona antes do primeiro render,
  // mesclando os defaults globais com os initialValues e injetando o
  // usuário atual como organizador e membro caso não venham nos initialValues.
  // Ser síncrono é importante para que o snapshot de comparação de alterações
  // e os defaultValues do useForm partam exatamente do mesmo objeto.
  const resolvedDefaults = useMemo<CreateEventFormValues>(() => {
    const userId = user?.id ?? null;
    const base: CreateEventFormValues = {
      ...DefaultEventForm,
      ...initialValues,
    };

    if (!userId) return base;

    const organizers =
      Array.isArray(base.organizerIds) && base.organizerIds.length > 0
        ? base.organizerIds
        : [userId];

    const members =
      Array.isArray(base.memberIds) && base.memberIds.length > 0
        ? base.memberIds
        : [userId];

    return { ...base, organizerIds: organizers, memberIds: members };
    // calculado uma única vez na montagem — userId não muda durante a sessão
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // instância do react-hook-form com validação Zod e mode onChange
  const methods = useForm<CreateEventFormValues>({
    defaultValues: resolvedDefaults,
    mode: "onChange",
    reValidateMode: "onChange",
    resolver: zodResolver(
      createEventSchema,
    ) as unknown as Resolver<CreateEventFormValues>,
  });

  // Imagem do evento — instanciado aqui (não em BasicInfoSection) porque o
  // provider não desmonta ao trocar de aba (BasicInfoSection desmonta, via
  // key por view do BaseViewNavigation); manter o estado aqui evita perder o
  // preview de uma imagem já enviada ao navegar entre abas.
  const {
    previewUrl: imagePreviewUrl,
    uploading: imageUploading,
    handleSelectImage,
    handleRemoveImage,
    reset: resetImageHandling,
  } = useImageHandling({
    context: "event",
    initialUrl: resolvedDefaults.imageUrl ?? null,
    initialImageId: resolvedDefaults.imageId ?? null,
    onImageUpload: (url, imageId) => {
      methods.setValue("imageUrl", url, { shouldDirty: true, shouldValidate: true });
      methods.setValue("imageId", imageId, { shouldDirty: true });
    },
    onImageRemove: () => {
      methods.setValue("imageUrl", null, { shouldDirty: true, shouldValidate: true });
      methods.setValue("imageId", null, { shouldDirty: true });
    },
  });

  const { isValid, isDirty } = useFormState({ control: methods.control });

  useEffect(() => {
    console.debug("[CreateEventFormProvider] form validity changed:", {
      isValid,
      isDirty,
    });
  }, [isValid, isDirty]);

  // membros adicionados localmente via UI (antes do submit)
  // mantidos separados do RHF para não misturar com os IDs do schema
  const [localMembersAdded, setLocalMembersAdded] = useState<EventMember[]>([]);

  const handleAddLocalMember = useCallback((member: EventMember) => {
    setLocalMembersAdded((prev) =>
      prev.find((m) => m.id === member.id) ? prev : [...prev, member],
    );
  }, []);

  const handleAddLocalMembers = useCallback((members: EventMember[]) => {
    setLocalMembersAdded((prev) => {
      const existing = new Set(prev.map((p) => p.id));
      const toAdd = members.filter((m) => !existing.has(m.id));
      return toAdd.length ? [...prev, ...toAdd] : prev;
    });
  }, []);

  const handleRemoveLocalMember = useCallback((id: string) => {
    setLocalMembersAdded((prev) => prev.filter((m) => m.id !== id));
  }, []);

  // fecha o painel chamando o callback do pai
  const performCloseDirectly = useCallback(() => {
    onClose?.();
  }, [onClose]);

  // reseta o form para os valores iniciais resolvidos e limpa membros locais
  const resetForm = useCallback(() => {
    try {
      methods.reset(resolvedDefaults);
    } catch (err) {
      console.warn("[CreateEventFormProvider] resetForm falhou:", err);
    }
    setLocalMembersAdded([]);
    resetImageHandling(resolvedDefaults.imageUrl ?? null, resolvedDefaults.imageId ?? null);
  }, [methods, resolvedDefaults, resetImageHandling]);

  // reseta e fecha — usado como callback de confirmação de descarte
  const performCloseAndReset = useCallback(() => {
    resetForm();
    performCloseDirectly();
  }, [resetForm, performCloseDirectly]);

  // centraliza a lógica de detecção de alterações e abertura do modal de confirmação
  const { handleRequestClose, handleExited, hasUnsavedChanges } =
    useCancelEventCreationBehavior({
      methods,
      initialValues: resolvedDefaults,
      localMembersAdded,
      handleRemoveLocalMember,
      resetForm,
      onConfirmDiscard: performCloseAndReset,
      onCloseFallback: performCloseDirectly,
    });

  // expõe API para o componente pai (BaseFloatingPanel) via ref
  useImperativeHandle(
    ref,
    () => ({
      handleRequestClose,
      handleExited,
      performCloseDirectly,
    }),
    [handleRequestClose, handleExited, performCloseDirectly],
  );

  // valor do contexto memoizado para evitar re-renders desnecessários nos consumidores
  const value = useMemo<CreateEventFormContextValue>(
    () => ({
      methods,
      localMembersAdded,
      handleAddLocalMember,
      handleAddLocalMembers,
      handleRemoveLocalMember,
      resetForm,
      requestClose: handleRequestClose,
      performCloseDirectly,
      hasUnsavedChanges,
      imagePreviewUrl,
      imageUploading,
      handleSelectImage,
      handleRemoveImage,
    }),
    [
      methods,
      localMembersAdded,
      handleAddLocalMember,
      handleAddLocalMembers,
      handleRemoveLocalMember,
      resetForm,
      handleRequestClose,
      performCloseDirectly,
      hasUnsavedChanges,
      imagePreviewUrl,
      imageUploading,
      handleSelectImage,
      handleRemoveImage,
    ],
  );

  return (
    <CreateEventFormContext.Provider value={value}>
      {/* FormProvider expõe os methods do RHF para todos os filhos via useFormContext */}
      <FormProvider {...methods}>{children}</FormProvider>
    </CreateEventFormContext.Provider>
  );
});

CreateEventFormProvider.displayName = "CreateEventFormProvider";
