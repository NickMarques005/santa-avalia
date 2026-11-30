import { useSessionStorage } from "@/app/contexts/global/storage/SessionStorageContext";
import { RouteToastPayload } from "@/app/router/route-components/RouteToastListener/types";
import { SessionStorageKeys } from "@/shared/constants/storage/session/sessionStorage-keys";
import {
  CreateEventFormValues,
  createEventSchema,
} from "@/features/events/constants/createEventSchema";
import useEventCreationService from "@/features/events/hooks/useEventCreationService";
import useEventNavigation from "@/shared/hooks/navigation/nav-types/useEventNavigation";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import { useMemo } from "react";
import { UseFormReturn, FieldPath, useFormState } from "react-hook-form";
import { useEventCreationValidation } from "./useCreateEventValidation";
import { useFocusFieldAcrossNavigation } from "@/features/form/hooks/useFocusFieldAcrossNavigation";
import { resolveTabForFieldPath } from "../constants/createEventFieldTabMap";
import { pickFirstInvalidFieldPath } from "./pickFirstInvalidFieldPath";
import { CreateEventTabType } from "@/features/events/constants/createEventTab.options";
import { useConfirmAction } from "@/shared/hooks/confirmation/useConfirmAction";
import { HiOutlineSparkles } from "react-icons/hi2";
import { useKickoffPopupStore } from "@/app/stores/kickoff-popup/kickoffPopup.store";

type UseCreateEventHandlerArgs = {
  methods: UseFormReturn<CreateEventFormValues>;
  onClose?: () => void;
  activeTab: CreateEventTabType;
  onTabChange: (tab: CreateEventTabType) => void;
};

const ROOT_SERVER_ERROR_KEY =
  "root.serverError" as FieldPath<CreateEventFormValues>;

export const useCreateEventHandler = ({
  methods,
  onClose,
  activeTab,
  onTabChange,
}: UseCreateEventHandlerArgs) => {
  const { handleSubmit, setError, clearErrors, reset } = methods;
  const { createEvent, isLoading: isMutating } = useEventCreationService();
  const { navigateToEventEditRoot } = useEventNavigation();
  const { error: toastError } = useRequestToast();
  const { setItem } = useSessionStorage();
  const showKickoff = useKickoffPopupStore((s) => s.show);
  const { validate: validateBusinessRules } =
    useEventCreationValidation(methods);
  const { confirmAndRun, confirmationProps } = useConfirmAction();

  const { focusField } = useFocusFieldAcrossNavigation<
    CreateEventFormValues,
    CreateEventTabType
  >({
    methods,
    resolveView: resolveTabForFieldPath as (path: string) => CreateEventTabType,
    currentView: activeTab,
    navigateToView: onTabChange,
  });

  const { isSubmitting } = useFormState({
    control: methods.control,
  });

  const submitDisabled = useMemo(() => {
    return Boolean(isMutating) || Boolean(isSubmitting);
  }, [isMutating, isSubmitting]);

  // Função que realiza a criação do evento após a confirmação do usuário
  const performCreateEvent = async (payload: CreateEventFormValues) => {
    try {
      const response = await createEvent(payload);
      const newEvent = response.data;

      reset();
      onClose?.();

      if (newEvent && newEvent.id) {
        // O sucesso vira o popup de início; o toast só fica para avisar o que o back não conseguiu criar.
        const warnings = newEvent.warnings ?? [];
        if (warnings.length > 0) {
          const routeToastPayload: RouteToastPayload = {
            type: "resource",
            variant: "info",
            title: "Alguns itens não foram criados",
            message: warnings.join(" "),
          };
          setItem(SessionStorageKeys.ROUTE_TOAST, routeToastPayload);
        }

        showKickoff({ kind: "event", mode: "created", id: newEvent.id, name: newEvent.name });
        navigateToEventEditRoot(newEvent.id);
      }
    } catch (err: unknown) {
      console.error("Erro ao criar evento:", err);

      if (err instanceof DefaultRequestError) {
        const message = err.message ?? "Erro ao criar evento";
        toastError(message);
        setError(ROOT_SERVER_ERROR_KEY, { type: "manual", message });
        return;
      }

      const message =
        err instanceof Error
          ? err.message
          : typeof err === "string"
            ? err
            : JSON.stringify(err);

      toastError(message || "Erro desconhecido ao criar evento");
      setError(ROOT_SERVER_ERROR_KEY, {
        type: "manual",
        message: message || "Erro desconhecido ao criar evento",
      });
    }
  };

  const onSubmit = handleSubmit(
    async (data) => {
      clearErrors(ROOT_SERVER_ERROR_KEY);

      // 1) validação de negócio (period etc.) — roda sempre, antes de
      // qualquer confirmação. zodResolver já rodou dentro de handleSubmit.
      const businessValidation = validateBusinessRules(data);
      if (!businessValidation.isValid) {
        focusField(businessValidation.blockingFieldPaths[0]);
        toastError(
          "Corrija os problemas no período do evento antes de continuar.",
        );
        return;
      }

      // 2) forma final do payload — segunda camada de segurança contra
      // drift entre resolver e schema (ver comentário original)
      const parsed = createEventSchema.safeParse(data);

      if (!parsed.success) {
        parsed.error.issues.forEach((issue) => {
          const path = issue.path.join(".");
          if (path) {
            setError(path as FieldPath<CreateEventFormValues>, {
              type: "manual",
              message: issue.message,
            });
          } else {
            setError(ROOT_SERVER_ERROR_KEY, {
              type: "manual",
              message: issue.message,
            });
          }
        });
        return;
      }

      // 3) só chega aqui com dados 100% válidos — agora sim pede confirmação
      // antes de disparar a chamada real de criação
      await confirmAndRun(() => performCreateEvent(parsed.data), {
        title: "Criar evento?",
        description: `Confirma a criação do evento "${parsed.data.name}"? Você poderá editar os detalhes depois.`,
        confirmText: "Criar evento",
        cancelText: "Revisar",
        danger: false,
        icon: HiOutlineSparkles,
      });
    },
    (errors) => {

      const firstErrorField = pickFirstInvalidFieldPath(errors);
      if (firstErrorField) {
        focusField(firstErrorField);
      }

      toastError("Preencha os campos obrigatórios destacados.");
    },
  );

  return {
    handleCreateEvent: onSubmit,
    isSubmitLoading: isMutating,
    submitDisabled,
    confirmationProps,
  };
};