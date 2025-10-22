import React, { forwardRef, useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState } from "react";
import { useForm, FormProvider, Resolver, useFormState } from "react-hook-form";
import { CreateEventFormValues, createEventSchema } from "@/shared/constants/validations/event/create/createEventSchema";
import { CreateEventFormContextValue } from "./types";
import { CreateEventFormContext } from "./CreateEventFormContext";
import { EventMember } from "@/shared/types/features/event/event.types";
import { zodResolver } from "@hookform/resolvers/zod";
import { DefaultEventForm } from "@/shared/constants/defaults/events/defaultEventForm";
import { useCancelEventCreationBehavior } from "../../sub-features/workspace/my-events/hooks/useCancelCreationEventBehavior";
import { useUser } from "@/app/contexts/global/user/UserContext";

export type CreateEventProviderHandle = {
  handleRequestClose: () => void;   // chamado quando painel solicita fechar (overlay/esc/X)
  handleExited: () => void;         // chamado *após* animação de saída (onExitComplete)
  performCloseDirectly: () => void; // fecha sem confirmação (chamada interna)
};

export type CreateEventFormProviderProps = {
  initialValues?: Partial<CreateEventFormValues>;
  onClose?: () => void; // callback que irá mudar o estado isOpen no pai
  children?: React.ReactNode;
};

export const CreateEventFormProvider = forwardRef<CreateEventProviderHandle, CreateEventFormProviderProps>(
  ({ initialValues = {}, onClose, children }, ref) => {
    // guard inicial para default values (preserva para reset)
    const initialRef = useRef<Partial<CreateEventFormValues>>(initialValues);
    const appliedRef = useRef(false);
    const { user } = useUser();

    // react-hook-form instance
    const methods = useForm<CreateEventFormValues>({
      defaultValues: {
        ...DefaultEventForm,
        ...initialValues, // initialValues pode sobrepor defaults
      },
      mode: "onChange",
      reValidateMode: "onChange",
      resolver: zodResolver(createEventSchema) as unknown as Resolver<CreateEventFormValues>,
    });

    const { isValid, isDirty } = useFormState({ control: methods.control });

    useEffect(() => {
      // loga sempre que a validade do formulário mudar
      console.debug("[CreateEventFormProvider] form validity changed:", { isValid, isDirty });
    }, [isValid, isDirty]);

    // estado local para membros adicionados (UI provider)
    const [localMembersAdded, setLocalMembersAdded] = useState<EventMember[]>([]);

    // helpers para membros locais
    const handleAddLocalMember = useCallback((member: EventMember) => {
      setLocalMembersAdded((prev) => (prev.find((m) => m.id === member.id) ? prev : [...prev, member]));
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

    // fecha o painel diretamente (callback passado pelo pai)
    const performCloseDirectly = useCallback(() => {
      if (typeof onClose === "function") onClose();
    }, [onClose]);

    // fecha o painel e reseta estado do provider/form
    const performCloseAndReset = useCallback(() => {
      try {
        methods.reset({
          name: "",
          shortDescription: "",
          imageUrl: null,
          period: {
            startDate: "",
            endDate: "",
            slots: [],
          },
          ...initialRef.current,
        });
      } catch (e) {
        console.warn("reset form failed", e);
      }
      setLocalMembersAdded([]);
      performCloseDirectly();
    }, [methods, performCloseDirectly]);

    // resetForm utilitário (disponível no contexto)
    const resetForm = useCallback(() => {
      try {
        methods.reset({
          name: "",
          shortDescription: "",
          imageUrl: null,
          period: { startDate: "", endDate: "", slots: [] },
          ...initialRef.current,
        });
      } catch (err) {
        console.warn("resetForm falhou", err);
      }
      setLocalMembersAdded([]);
    }, [methods]);

    // merge dos initialValues (pra comparar no hook)
    const initialValuesMerged = useMemo(() => ({ ...DefaultEventForm, ...(initialRef.current ?? {}) }), []);

    // Usa o hook que centraliza a lógica de descobrir se tem alterações e abrir modal
    const { handleRequestClose, handleExited, hasUnsavedChanges } = useCancelEventCreationBehavior({
      methods,
      initialValues: initialValuesMerged,
      localMembersAdded,
      handleRemoveLocalMember,
      resetForm,
      onConfirmDiscard: performCloseAndReset,
      onCloseFallback: performCloseDirectly,
    });

    // expõe API via ref para o pai (panel)
    useImperativeHandle(
      ref,
      () => ({
        handleRequestClose,
        handleExited,
        performCloseDirectly,
      }),
      [handleRequestClose, handleExited, performCloseDirectly]
    );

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
      ]
    );

    // useEffect para adicionar valores default de organizadores e membros
    useEffect(() => {
      if (appliedRef.current) return;
      appliedRef.current = true;

      const currentUserId = user?.id ?? null;
      if (!currentUserId) return;

      // pega valores atuais do form (pode ser defaultValues)
      const currentOrganizers: string[] | undefined = methods.getValues("organizerIds");
      const currentMembers: string[] | undefined = methods.getValues("memberIds");

      // se já tiverem valores, não sobrescrevemos
      const organizers = Array.isArray(currentOrganizers) && currentOrganizers.length > 0
        ? currentOrganizers
        : [currentUserId];

      const members = Array.isArray(currentMembers) && currentMembers.length > 0
        ? currentMembers
        : [currentUserId];

      // atualiza initialRef para próximas resets e faz reset do form com merge
      initialRef.current = {
        ...initialRef.current,
        organizerIds: organizers,
        memberIds: members,
      };

      // aplica no form (mantendo outros campos já definidos)
      methods.reset({
        ...DefaultEventForm,
        ...initialRef.current,
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [user]);

    return (
      <CreateEventFormContext.Provider value={value}>
        <FormProvider {...methods}>{children}</FormProvider>
      </CreateEventFormContext.Provider>
    );
  }
);

CreateEventFormProvider.displayName = "CreateEventFormProvider";