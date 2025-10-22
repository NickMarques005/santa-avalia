import { useSessionStorage } from "@/app/contexts/global/storage/SessionStorageContext";
import { RouteToastPayload } from "@/app/router/route-components/RouteToastListener/types";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import { SessionStorageKeys } from "@/shared/constants/storage/session/sessionStorage-keys";
import {
  CreateEventFormValues,
  createEventSchema,
} from "@/shared/constants/validations/event/create/createEventSchema";
import useEventCreationService from "@/shared/hooks/api/event/useEventCreationService";
import useDesktopNavigation from "@/shared/hooks/navigation/nav-types/useDesktopNavigation";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { DefaultRequestError } from "@/shared/types/api/default-error";
import { useMemo } from "react";
import { UseFormReturn, FieldPath, useFormState } from "react-hook-form";

type UseCreateEventHandlerArgs = {
  methods: UseFormReturn<CreateEventFormValues>;
  onClose?: () => void;
};

const ROOT_FORM_ERROR_KEY = "_form" as const;

export const useCreateEventHandler = ({
  methods,
  onClose,
}: UseCreateEventHandlerArgs) => {
  const { handleSubmit, setError, reset } = methods;
  const { createEvent, isLoading: isMutating } = useEventCreationService();
  const { hardNavigateToMyCurrentEvent } = useDesktopNavigation();
  const { error: toastError } = useRequestToast();
  const { setItem } = useSessionStorage();

  const { isSubmitting, isValid } = useFormState({
    control: methods.control,
  });

  const submitDisabled = useMemo(() => {
    const rhfInvalid = typeof isValid === "boolean" ? !isValid : false;
    return Boolean(isMutating) || Boolean(isSubmitting) || rhfInvalid;
  }, [isMutating, isSubmitting, isValid]);

  const onSubmit = handleSubmit(
    async (data) => {
      try {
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
              setError(
                ROOT_FORM_ERROR_KEY as unknown as FieldPath<CreateEventFormValues>,
                {
                  type: "manual",
                  message: issue.message,
                }
              );
            }
          });
          return;
        }

        const payload = parsed.data;

        // chama service
        const response = await createEvent(payload);
        const newEvent = response.data;
        // sucesso -> reset e fechar modal/sidepanel
        reset();
        onClose?.();

        //Após criação navegar para o evento recém criado
        if (newEvent && newEvent.slug) {
          // monte o RouteToastPayload (exemplo)
          const routeToastPayload: RouteToastPayload = {
            type: "resource",
            variant: "success",
            title: "Evento criado com sucesso",
            message: `O evento "${newEvent.name}" já está disponível em sua lista.`,
            targetPath: `${CompleteDesktopPaths.WORKSPACE_MY_EVENTS}/${encodeURIComponent(
              newEvent.slug
            )}`,
          };

          // use o provider para setar a key (ele serializa e dispara event custom)
          setItem(SessionStorageKeys.ROUTE_TOAST, routeToastPayload);

          // navega para a rota do evento (hard navigation para reconstruir app caso queira)
          hardNavigateToMyCurrentEvent(newEvent.slug);
          return;
        }
      } catch (err: unknown) {
        console.error("Erro ao criar evento:", err);

        if (err instanceof DefaultRequestError) {
          const message = err.message ?? "Erro ao criar evento";

          toastError(message);
          setError(
            ROOT_FORM_ERROR_KEY as unknown as FieldPath<CreateEventFormValues>,
            {
              type: "manual",
              message,
            }
          );

          return;
        }

        // fallback genérico
        const message =
          err instanceof Error
            ? err.message
            : typeof err === "string"
            ? err
            : JSON.stringify(err);

        toastError(message || "Erro desconhecido ao criar evento");

        setError(
          ROOT_FORM_ERROR_KEY as unknown as FieldPath<CreateEventFormValues>,
          {
            type: "manual",
            message: message || "Erro desconhecido ao criar evento",
          }
        );
      }
    },
    (errors) => {
      // client-side RHF errors
      console.debug("[CreateEvent] RHF client errors:", errors);
    }
  );

  return {
    handleCreateEvent: onSubmit,
    isSubmitLoading: isMutating,
    submitDisabled,
  };
};
