import React, { useCallback, useEffect, useMemo } from "react";
import { useForm, Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LuUserMinus } from "react-icons/lu";
import { eventSettingsSchema } from "@/features/events/constants/eventSettingsSchema";
import { DefaultEventSettings } from "@/features/events/constants/defaultEventSettings";
import { DefaultEventRolePermissions } from "@/features/events/constants/defaultEventRolePermissions";
import { EventSettings } from "@/shared/types/event/event.settings.types";
import type { EventRole } from "@/shared/types/event/event.structure.types";
import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import { useEventSettingsUpdateService } from "@/features/events/hooks/useEventSettingsUpdateService";
import { useEventManagementPermissions } from "@/features/events/hooks/useEventManagementPermissions";
import {
  buildEventSettingsPatch,
  normalizeEventRolePermissions,
} from "@/features/events/helpers/buildEventSettingsPatch";
import { deepMergeWithDefaults } from "@/shared/utils/object/deepMerge";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { isUserOrganizerInEvent } from "@/shared/utils/permissions/eventOrganizerPermissions";
import { useConfirmAction } from "@/shared/hooks/confirmation/useConfirmAction";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel";
import { EditEventSettingsContext } from "./EditEventSettingsContext";
import {
  EditEventSettingsContextValue,
  EditEventSettingsProviderProps,
} from "./types";

export const EditEventSettingsProvider: React.FC<
  EditEventSettingsProviderProps
> = ({ children }) => {
  const { currentEvent } = useCurrentEditEvent();
  const event = currentEvent?.event;

  const buildDefaults = useCallback((): EventSettings => {
    // Deep merge, não shallow spread: a API pode retornar qualquer grupo
    // (registration, notifications, ...) parcialmente preenchido — um spread
    // raso substituiria o grupo inteiro e perderia os campos que só existem
    // no default (ex: um "registration" salvo faltando "enabled" perderia o
    // default também pros campos que ele tem). "roles" é tratado à parte
    // logo abaixo — não passa por esse merge genérico.
    const merged = deepMergeWithDefaults(DefaultEventSettings, event?.settings);
    // Normaliza roles à parte (não só na hora do patch): mesmo com deep
    // merge, "avaliador" pode não ter canEditEvent/canManageMembers em
    // NENHUM dos dois lados (nem na API, nem no default local) — são
    // obrigatórios pelo schema, então sem isso o form nasce com um estado
    // que a própria validação já considera inválido, mesmo sem o usuário
    // ter mexido em nada.
    return {
      ...merged,
      // permissionPreset NÃO pode vir do deep-merge-com-defaults: ausência
      // desse campo no evento (criado antes desta feature) tem um
      // significado próprio — "custom"/destravado — diferente de "sem
      // preset explícito, usa o default do sistema" que o merge aplicaria a
      // qualquer outro grupo. Mesma regra que eventSettings.service.ts usa
      // no backend (currentPreset ?? "custom"), pra UI e API nunca
      // divergirem sobre se a matriz deveria estar travada.
      permissionPreset: event?.settings?.permissionPreset ?? "custom",
      // roles TAMBÉM não pode vir de `merged` (deepMergeWithDefaults): esse
      // merge é recursivo por chave, então uma permissão que o preset ativo
      // do evento não define mas que DefaultEventSettings.roles (usado só
      // como scaffold pros OUTROS grupos) por acaso define vazava pro form
      // como se tivesse sido salva — mesma classe de bug corrigida em
      // eventSettings.service.ts (rolesFromPreset). roles usa exatamente o
      // que a API devolveu; só cai pro default quando o evento nunca teve
      // roles salvo (novo/legado).
      roles: normalizeEventRolePermissions(
        event?.settings?.roles ?? DefaultEventRolePermissions,
      ),
    };
  }, [event?.settings]);

  const methods = useForm<EventSettings>({
    defaultValues: buildDefaults(),
    mode: "onChange",
    reValidateMode: "onChange",
    resolver: zodResolver(
      eventSettingsSchema,
    ) as unknown as Resolver<EventSettings>,
  });

  const { formState, reset, getValues } = methods;
  const { isDirty } = formState;

  // Resincroniza os defaults quando o settings do evento muda vindo de fora
  // (carga inicial assíncrona ou update de outro membro via socket).
  // Depende de event?.updatedAt (primitivo, só muda quando o evento é
  // realmente atualizado no backend) em vez de event?.settings (objeto) —
  // CurrentEditEventProvider remonta o objeto currentEvent a cada mudança de
  // isFetching, então uma dependência por referência reagiria a esses
  // re-renders "de bastidor" e resetaria o form no meio de uma edição.
  useEffect(() => {
    if (isDirty) return;
    reset(buildDefaults());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [event?.updatedAt]);

  const { updateSettings, isUpdating } = useEventSettingsUpdateService({
    id: event?.id ?? "",
  });

  const { canManageSettings } = useEventManagementPermissions(event);
  const { user } = useUser();
  const isOrganizer = isUserOrganizerInEvent(user?.id ?? "", event);

  const { success, error: toastError } = useRequestToast();
  const { confirmAndRun, confirmationProps } = useConfirmAction();

  const cancel = useCallback(() => {
    reset(buildDefaults());
  }, [reset, buildDefaults]);

  const performSave = useCallback(
    async (patch: Partial<EventSettings>) => {
      try {
        await updateSettings(patch);
        success("As alterações nas configurações do evento foram salvas", "Configurações atualizadas com sucesso");
        reset(getValues());
      } catch (err) {
        if (err instanceof DefaultRequestError) {
          if (err.status === 403) {
            toastError(
              "Você não tem permissão para alterar as configurações deste evento.",
            );
          } else if (err.status === 409) {
            toastError(
              "Este evento está arquivado — desarquive para editar as configurações.",
            );
          } else {
            toastError(
              err.message ?? "Erro ao salvar as configurações do evento.",
            );
          }
          return;
        }
        toastError(
          err instanceof Error
            ? err.message
            : "Erro desconhecido ao salvar as configurações.",
        );
      }
    },
    [updateSettings, success, toastError, reset, getValues],
  );

  const save = useCallback(async () => {
    if (!event) return;

    // Valida só o que vai ser enviado (o patch, já normalizado por
    // buildEventSettingsPatch), não o snapshot inteiro do form: validar tudo
    // faria um save de "visibility" falhar por causa de um grupo (ex: roles)
    // que o usuário nem tocou e que já veio incompleto da API/dos defaults.
    const patch = buildEventSettingsPatch(formState.dirtyFields, getValues());
    if (Object.keys(patch).length === 0) return;

    const parsed = eventSettingsSchema.safeParse(patch);
    if (!parsed.success) {
      const fields = [
        ...new Set(parsed.error.issues.map((issue) => issue.path.join("."))),
      ].join(", ");
      toastError(
        fields
          ? `Corrija os campos inválidos antes de salvar: ${fields}.`
          : "Corrija os campos inválidos antes de salvar.",
      );
      return;
    }

    // Auto-trancamento: usuário não-organizador desligando canManageSettings
    // do próprio papel perderia acesso a esta tela depois de salvar — pede
    // confirmação explícita antes de enviar (organizer sempre bypassa o
    // check de permissão, então nunca se tranca fora por essa via).
    const myRole = user?.role as EventRole | undefined;
    const losesOwnAccess =
      !isOrganizer &&
      !!myRole &&
      event.settings?.roles?.[myRole]?.canManageSettings === true &&
      patch.roles?.[myRole]?.canManageSettings === false;

    if (losesOwnAccess) {
      void confirmAndRun(() => performSave(patch), {
        title: "Remover seu próprio acesso?",
        description:
          "Você está desligando a permissão de gerenciar configurações do seu próprio papel. Depois de salvar, só um organizador ou outro administrador poderá reverter isso.",
        confirmText: "Salvar mesmo assim",
        cancelText: "Cancelar",
        danger: true,
        keepOpenWhileRunning: true,
        icon: LuUserMinus,
      });
      return;
    }

    await performSave(patch);
  }, [
    event,
    getValues,
    formState.dirtyFields,
    user?.role,
    isOrganizer,
    confirmAndRun,
    performSave,
    toastError,
  ]);

  const value = useMemo<EditEventSettingsContextValue>(
    () => ({
      methods,
      save,
      cancel,
      isSaving: isUpdating,
      isDirty,
      canManageSettings,
    }),
    [methods, save, cancel, isUpdating, isDirty, canManageSettings],
  );

  return (
    <EditEventSettingsContext.Provider value={value}>
      {children}
      <ConfirmationFloatingPanel {...confirmationProps} />
    </EditEventSettingsContext.Provider>
  );
};

EditEventSettingsProvider.displayName = "EditEventSettingsProvider";
