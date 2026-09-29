import { useCallback, useEffect, useMemo, useState } from "react";
import { useSearchCollaboratorsPaginated } from "@/features/user/services/useSearchCollaboratorsPaginated.api";
import { useAddEventMembers } from "@/features/events/services/useAddEventMembers.api";
import { useCreateEntryInvite } from "@/features/events/services/useCreateEntryInvite.api";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useSelection } from "@/shared/hooks/ui/selection/useSelection";
import type { AppUser } from "@/features/user/types/user.types";

export interface SelectedAddMember {
  user: AppUser;
  isOrganizer: boolean;
}

export interface UseAddEventMembersBehaviorParams {
  eventId: string | null;
  allowDirectAdd: boolean;
  onDone: () => void;
  // memberIds atuais do evento (já vem carregado em currentEvent.event, sem
  // custo extra de fetch) — passado pra busca de colaboradores excluir quem
  // já é membro, não faz sentido sugerir re-adicionar.
  memberIds?: string[];
}

const SEARCH_PAGE_SIZE = 5;

export function useAddEventMembersBehavior({
  eventId,
  allowDirectAdd,
  onDone,
  memberIds = [],
}: UseAddEventMembersBehaviorParams) {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<Map<string, SelectedAddMember>>(new Map());

  // Modo de seleção da busca — enquanto ativo, marcar um usuário só o guarda
  // como "pendente" (checkbox marcado); ele só entra de fato em `selected`
  // quando o usuário confirma a seleção, permitindo escolher vários antes de
  // adicionar de uma vez.
  const [searchSelectionMode, setSearchSelectionMode] = useState(false);
  const [searchPicks, setSearchPicks] = useState<Map<string, AppUser>>(new Map());

  // Modo de seleção da lista "Membros selecionados" — permite marcar vários
  // membros já escolhidos para remover de uma vez, em vez de um por um.
  const [membersSelectionMode, setMembersSelectionMode] = useState(false);
  const membersRemovalSelection = useSelection<string>();

  useEffect(() => {
    const t = window.setTimeout(() => setDebouncedSearch(search.trim()), 300);
    return () => window.clearTimeout(t);
  }, [search]);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch]);

  const searchQuery = useSearchCollaboratorsPaginated({
    search: debouncedSearch,
    page,
    limit: SEARCH_PAGE_SIZE,
    excludeUserIds: memberIds,
  });

  const addMembersMutation = useAddEventMembers();
  const createEntryInvite = useCreateEntryInvite();
  const { success, error } = useRequestToast();

  const selectedIds = useMemo(() => new Set(selected.keys()), [selected]);

  // Nunca remove da lista quem já foi selecionado — a página vem do
  // servidor com tamanho fixo (SEARCH_PAGE_SIZE), então filtrar aqui
  // deixava a página "vazia" quando todos os resultados dela eram
  // selecionados (contagem/totalPages não reflete o filtro local). O
  // card já mostra o estado "já adicionado" via `excluded` (ver
  // SearchMembersSection), mesmo padrão de EventMemberSearchField.
  const results = useMemo(() => searchQuery.data?.data ?? [], [searchQuery.data]);
  const total = searchQuery.data?.total ?? 0;
  const limit = searchQuery.data?.limit ?? SEARCH_PAGE_SIZE;
  const totalPages = total > 0 ? Math.ceil(total / limit) : 1;

  const toggleSelect = useCallback((user: AppUser) => {
    setSelected((prev) => {
      const next = new Map(prev);
      if (next.has(user.id)) next.delete(user.id);
      else next.set(user.id, { user, isOrganizer: false });
      return next;
    });
  }, []);

  const removeSelected = useCallback((userId: string) => {
    setSelected((prev) => {
      const next = new Map(prev);
      next.delete(userId);
      return next;
    });
  }, []);

  const removeMultipleSelected = useCallback((userIds: string[]) => {
    if (userIds.length === 0) return;
    setSelected((prev) => {
      const next = new Map(prev);
      userIds.forEach((id) => next.delete(id));
      return next;
    });
  }, []);

  const enterSearchSelectionMode = useCallback(() => {
    setSearchSelectionMode(true);
  }, []);

  const cancelSearchSelection = useCallback(() => {
    setSearchSelectionMode(false);
    setSearchPicks(new Map());
  }, []);

  const toggleSearchPick = useCallback((user: AppUser) => {
    setSearchPicks((prev) => {
      const next = new Map(prev);
      if (next.has(user.id)) next.delete(user.id);
      else next.set(user.id, user);
      return next;
    });
  }, []);

  const confirmSearchSelection = useCallback(() => {
    setSelected((prev) => {
      const next = new Map(prev);
      searchPicks.forEach((user, id) => {
        if (!next.has(id)) next.set(id, { user, isOrganizer: false });
      });
      return next;
    });
    setSearchPicks(new Map());
    setSearchSelectionMode(false);
  }, [searchPicks]);

  const searchPickedIds = useMemo(() => new Set(searchPicks.keys()), [searchPicks]);

  const toggleOrganizerIntent = useCallback((userId: string) => {
    setSelected((prev) => {
      const entry = prev.get(userId);
      if (!entry) return prev;
      const next = new Map(prev);
      next.set(userId, { ...entry, isOrganizer: !entry.isOrganizer });
      return next;
    });
  }, []);

  // Assign/unassign são o mesmo toggle por baixo — como essas seleções ainda
  // não foram enviadas (não são organizadores reais do evento), não há a
  // trava de "não pode remover o último organizador" que useSelectMembersBehavior
  // aplica pra membros já persistidos.
  const assignAsOrganizer = toggleOrganizerIntent;
  const unassignAsOrganizer = toggleOrganizerIntent;

  const organizers = useMemo(
    () => Array.from(selected.values()).filter((s) => s.isOrganizer).map((s) => s.user),
    [selected],
  );
  const nonOrganizerMembers = useMemo(
    () => Array.from(selected.values()).filter((s) => !s.isOrganizer).map((s) => s.user),
    [selected],
  );

  const toggleMembersSelectionMode = useCallback(() => {
    setMembersSelectionMode((prev) => {
      if (prev) membersRemovalSelection.deselectAll();
      return !prev;
    });
  }, [membersRemovalSelection]);

  const removeMarkedMembers = useCallback(() => {
    removeMultipleSelected(Array.from(membersRemovalSelection.selectedIds));
    membersRemovalSelection.deselectAll();
    setMembersSelectionMode(false);
  }, [removeMultipleSelected, membersRemovalSelection]);

  const clearAllMembers = useCallback(() => {
    removeMultipleSelected(nonOrganizerMembers.map((m) => m.id));
    membersRemovalSelection.deselectAll();
    setMembersSelectionMode(false);
  }, [removeMultipleSelected, nonOrganizerMembers, membersRemovalSelection]);

  const reset = useCallback(() => {
    setSearch("");
    setPage(1);
    setSelected(new Map());
    setSearchSelectionMode(false);
    setSearchPicks(new Map());
    setMembersSelectionMode(false);
    membersRemovalSelection.deselectAll();
  }, [membersRemovalSelection]);

  const submit = useCallback(async () => {
    if (!eventId || selected.size === 0) return;
    const items = Array.from(selected.values());

    if (allowDirectAdd) {
      try {
        const response = await addMembersMutation.mutateAsync({
          eventId,
          members: items.map((i) => ({ userId: i.user.id, isOrganizer: i.isOrganizer })),
        });
        const { added, skipped, warnings } = response.data;
        if (added.length > 0) {
          success(
            `${added.length} membro${added.length !== 1 ? "s" : ""} adicionado${added.length !== 1 ? "s" : ""}.`,
            "Membros adicionados com sucesso",
          );
        }
        [...skipped, ...warnings].forEach(({ userId, reason }) => {
          const name = items.find((i) => i.user.id === userId)?.user.name ?? userId;
          error(`${name}: ${reason}`);
        });
        reset();
        onDone();
      } catch (e) {
        error(e instanceof Error ? e.message : "Não foi possível adicionar os membros.");
      }
      return;
    }

    const results = await Promise.allSettled(
      items.map((i) => createEntryInvite.mutateAsync({ eventId, userId: i.user.id })),
    );
    const succeeded = results.filter((r) => r.status === "fulfilled").length;
    if (succeeded > 0) {
      success(
        `${succeeded} convite${succeeded !== 1 ? "s" : ""} enviado${succeeded !== 1 ? "s" : ""}.`,
        "Convites enviados com sucesso",
      );
    }
    results.forEach((r, idx) => {
      if (r.status === "rejected") {
        const name = items[idx].user.name;
        const message =
          r.reason instanceof Error ? r.reason.message : "Não foi possível convidar.";
        error(`${name}: ${message}`);
      }
    });
    reset();
    onDone();
  }, [eventId, selected, allowDirectAdd, addMembersMutation, createEntryInvite, success, error, reset, onDone]);

  return {
    search,
    setSearch,
    page,
    setPage,
    results,
    totalPages,
    isSearching: searchQuery.isLoading || searchQuery.isFetching,
    selected: Array.from(selected.values()),
    selectedIds,
    organizers,
    nonOrganizerMembers,
    toggleSelect,
    removeSelected,
    toggleOrganizerIntent,
    assignAsOrganizer,
    unassignAsOrganizer,
    submit,
    reset,
    isSubmitting: addMembersMutation.isPending || createEntryInvite.isPending,
    searchSelectionMode,
    enterSearchSelectionMode,
    cancelSearchSelection,
    confirmSearchSelection,
    toggleSearchPick,
    searchPickedIds,
    searchPicksCount: searchPicks.size,
    membersSelectionMode,
    toggleMembersSelectionMode,
    membersRemovalSelection,
    removeMarkedMembers,
    clearAllMembers,
  };
}

export default useAddEventMembersBehavior;
