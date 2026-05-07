import { useCallback, useEffect, useMemo } from "react";
import { Control, UseFormSetValue, useWatch } from "react-hook-form";
import { CreateEventFormValues } from "@/shared/constants/validations/event/create/createEventSchema";
import { AppUser, UserData } from "@/shared/types/user/user.types";
import { useCreateEventForm } from "@/features/desktop/contexts/CreateEventContext";
import { userCanBeEventOrganizer } from "@/shared/utils/permissions/eventOrganizerPermissions";

interface UseSelectMembersBehaviorArgs {
  control: Control<CreateEventFormValues>;
  setValue: UseFormSetValue<CreateEventFormValues>;
  currentUser: UserData | null;
}

export function useSelectMembersBehavior({
  control,
  setValue,
  currentUser,
}: UseSelectMembersBehaviorArgs) {
  const { localMembersAdded, handleAddLocalMembers, handleRemoveLocalMember } = useCreateEventForm();

  // valores crus do form
  const rawMemberIds = useWatch({ control, name: "memberIds" }) as string[] | undefined;
  const rawOrganizerIds = useWatch({ control, name: "organizerIds" }) as string[] | undefined;

  // referência estável / normalizada
  const memberIds = useMemo(() => rawMemberIds ?? [], [rawMemberIds]);
  const organizerIds = useMemo(() => rawOrganizerIds ?? [], [rawOrganizerIds]);

  // conjuntos para checagens rápidas
  const memberSet = useMemo(() => new Set(memberIds), [memberIds]);
  const organizerSet = useMemo(() => new Set(organizerIds), [organizerIds]);

  // existingIds usado pelo autocomplete para evitar duplicatas (inclui organizers também)
  const existingIds = useMemo(() => {
    const s = new Set<string>(memberIds);
    for (const oid of organizerIds) s.add(oid);
    return s;
  }, [memberIds, organizerIds]);

  // membros que são organizers (apenas AppUsers locais)
  const organizers = useMemo(() => {
    if (!localMembersAdded || localMembersAdded.length === 0) return [];
    const set = new Set(organizerIds);
    return localMembersAdded.filter((u) => set.has(u.id));
  }, [localMembersAdded, organizerIds]);

  // visibleMembers = localMembersAdded menos os organizers (para lista "Membros vinculados")
  const visibleMembers = useMemo(() => {
    if (!localMembersAdded || localMembersAdded.length === 0) return [];
    const set = new Set(organizerIds);
    return localMembersAdded.filter((u) => !set.has(u.id));
  }, [localMembersAdded, organizerIds]);

  // init: garante currentUser em memberIds e, se não houver organizers, torna-o organizer (apenas no mount)
  useEffect(() => {
    if (!currentUser) return;

    const curId = String(currentUser.id);

    // garante memberIds contenha currentUser
    if (!memberSet.has(curId)) {
      setValue("memberIds", [...memberIds, curId], { shouldDirty: true, shouldValidate: true });
      handleAddLocalMembers([currentUser]);
    } else {
      // se já é member, certifique-se de que localMembersAdded contenha o objeto (para render)
      const found = localMembersAdded?.find((m) => m.id === curId);
      if (!found) {
        handleAddLocalMembers([currentUser]);
      }
    }

    // se não houver organizers definidos, torna o currentUser organizer (comportamento inicial)
    if ((!organizerIds || organizerIds.length === 0) && curId) {
      setValue("organizerIds", [curId], { shouldDirty: true, shouldValidate: true });
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // adiciona usuários como membros do evento
  const addUsersToEvent = useCallback(
    (users: AppUser[]) => {
      if (!users || users.length === 0) return;
      const toAdd = users.filter((u) => !memberSet.has(u.id));
      if (toAdd.length === 0) return;

      const newMemberIds = [...memberIds, ...toAdd.map((u) => u.id)];
      setValue("memberIds", newMemberIds, { shouldDirty: true, shouldValidate: true });
      handleAddLocalMembers(toAdd);
    },
    [memberIds, memberSet, handleAddLocalMembers, setValue]
  );

  /**
   * remove membro do evento (remove também de organizers)
   * retorna boolean: true = removido com sucesso; false = bloqueado (ex: tentativa de remover último organizer)
   */
  const removeMemberFromEvent = useCallback(
    (id: string): boolean => {
      if (!id) return false;

      // se for organizer e for o último organizer -> bloquear
      if (organizerSet.has(id) && organizerIds.length <= 1) {
        // bloqueado: não remove o último organizer
        console.warn("removeMemberFromEvent blocked: would remove last organizer");
        return false;
      }

      if (memberSet.has(id)) {
        const newMemberIds = memberIds.filter((mid) => mid !== id);
        setValue("memberIds", newMemberIds, { shouldDirty: true, shouldValidate: true });
      }
      if (organizerSet.has(id)) {
        const neworganizerIds = organizerIds.filter((oid) => oid !== id);
        setValue("organizerIds", neworganizerIds, { shouldDirty: true, shouldValidate: true });
      }
      // atualiza provider/UI local
      handleRemoveLocalMember(id);
      return true;
    },
    [memberIds, organizerIds, memberSet, organizerSet, handleRemoveLocalMember, setValue]
  );

  /**
   * atribuir membro como organizer (aceita AppUser ou id)
   * retorna boolean: true = sucesso; false = não atribuído (ex: regra de role bloqueou)
   */
  const assignMemberAsOrganizer = useCallback(
    (userOrId: AppUser | string): boolean => {
      const id = typeof userOrId === "string" ? userOrId : userOrId.id;
      if (!id) return false;

      // tenta resolver AppUser (preferível para checar role)
      let targetUser: AppUser | undefined;
      if (typeof userOrId === "string") {
        targetUser = localMembersAdded?.find((m) => m.id === userOrId);
      } else {
        targetUser = userOrId;
      }

      // se tivermos um AppUser, checamos role permitido
      if (targetUser && !userCanBeEventOrganizer(targetUser)) {
        // bloqueado por política
        console.warn(
          `assignMemberAsOrganizer blocked: user ${targetUser.id} role=${targetUser.role} is not allowed to be organizer`
        );
        return false;
      }

      // se não for member, adiciona como member (e provider se tivermos o AppUser)
      if (!memberSet.has(id)) {
        if (targetUser) {
          setValue("memberIds", [...memberIds, id], { shouldDirty: true, shouldValidate: true });
          handleAddLocalMembers([targetUser]);
        } else {
          setValue("memberIds", [...memberIds, id], { shouldDirty: true, shouldValidate: true });
        }
      }

      // adiciona em organizerIds caso não exista
      if (!organizerSet.has(id)) {
        setValue("organizerIds", [...organizerIds, id], { shouldDirty: true, shouldValidate: true });
      }

      return true;
    },
    [memberIds, organizerIds, memberSet, organizerSet, handleAddLocalMembers, localMembersAdded, setValue]
  );

  /**
   * desatribuir member como organizer (mantém como member)
   * retorna boolean: true = desatribuído; false = bloqueado (ex: seria último organizer)
   */
  const unassignMemberAsOrganizer = useCallback(
    (id: string): boolean => {
      if (!id) return false;

      // bloquear se for último organizer
      if (organizerSet.has(id) && organizerIds.length <= 1) {
        console.warn("unassignMemberAsOrganizer blocked: would remove last organizer");
        return false;
      }

      if (organizerSet.has(id)) {
        setValue("organizerIds", organizerIds.filter((oid) => oid !== id), { shouldDirty: true, shouldValidate: true });
      }
      return true;
    },
    [organizerIds, organizerSet, setValue]
  );

  return {
    // dados
    memberIds,
    organizerIds,
    existingIds,
    localMembersAdded,
    organizers,
    visibleMembers,

    // ações (retornam boolean quando aplicável)
    addUsersToEvent, // adiciona members
    removeMemberFromEvent, // remove member + organizer -> boolean
    assignMemberAsOrganizer, // torna member => organizer (aceita AppUser ou id) -> retorna boolean
    unassignMemberAsOrganizer, // remove organizer (mantém como member) -> boolean
  };
}

export default useSelectMembersBehavior;