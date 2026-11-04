import { useCallback, useEffect, useMemo, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useGetAddableEvents } from "@/features/events/services/useGetAddableEvents.api";
import { useAddEventMembers } from "@/features/events/services/useAddEventMembers.api";
import { useCreateEntryInvite } from "@/features/events/services/useCreateEntryInvite.api";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import type { AppUser } from "@/features/user/types/user.types";
import type { AddableEventItem } from "@/features/events/types/event.addable.types";

const PAGE_SIZE = 6;

interface Params {
  user: AppUser | null;
  onDone: () => void;
}

export function useAddUserToEventBehavior({ user, onDone }: Params) {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [page, setPage] = useState(1);
  // Guarda o item inteiro: a seleção atravessa páginas/buscas e o envio precisa do `mode` de cada evento.
  const [selected, setSelected] = useState<Map<string, AddableEventItem>>(new Map());

  const userId = user?.id ?? null;

  useEffect(() => {
    const t = window.setTimeout(() => setDebouncedSearch(search.trim()), 300);
    return () => window.clearTimeout(t);
  }, [search]);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch]);

  // Outro usuário-alvo = recomeça do zero.
  useEffect(() => {
    setSearch("");
    setPage(1);
    setSelected(new Map());
  }, [userId]);

  const query = useGetAddableEvents({
    targetUserId: userId,
    search: debouncedSearch,
    page,
    limit: PAGE_SIZE,
  });

  const queryClient = useQueryClient();
  const addMembers = useAddEventMembers();
  const createEntryInvite = useCreateEntryInvite();
  const { success, error } = useRequestToast();

  const results = useMemo(() => query.data?.data ?? [], [query.data]);
  const total = query.data?.total ?? 0;
  const limit = query.data?.limit ?? PAGE_SIZE;
  const totalPages = total > 0 ? Math.ceil(total / limit) : 1;
  const selectedIds = useMemo(() => new Set(selected.keys()), [selected]);
  const selectedItems = useMemo(() => Array.from(selected.values()), [selected]);

  const toggle = useCallback((event: AddableEventItem) => {
    if (event.blockedReason) return;
    setSelected((prev) => {
      const next = new Map(prev);
      if (next.has(event.id)) next.delete(event.id);
      else next.set(event.id, event);
      return next;
    });
  }, []);

  const reset = useCallback(() => {
    setSearch("");
    setPage(1);
    setSelected(new Map());
  }, []);

  const submit = useCallback(async () => {
    if (!user || selectedItems.length === 0) return;

    const outcomes = await Promise.allSettled(
      selectedItems.map(async (event) => {
        if (event.mode === "direct") {
          const { data } = await addMembers.mutateAsync({
            eventId: event.id,
            members: [{ userId: user.id }],
          });
          const problem = [...data.skipped, ...data.warnings][0];
          if (problem) throw new Error(problem.reason);
          return;
        }
        await createEntryInvite.mutateAsync({ eventId: event.id, userId: user.id });
      }),
    );

    const added = selectedItems.filter((e, i) => e.mode === "direct" && outcomes[i].status === "fulfilled").length;
    const invited = selectedItems.filter((e, i) => e.mode === "invite" && outcomes[i].status === "fulfilled").length;
    if (added > 0) {
      success(`${user.name} foi adicionado a ${added} evento${added !== 1 ? "s" : ""}.`, "Membro adicionado");
    }
    if (invited > 0) {
      success(`Convite${invited !== 1 ? "s" : ""} enviado${invited !== 1 ? "s" : ""} a ${user.name}.`, "Convites enviados");
    }
    outcomes.forEach((outcome, i) => {
      if (outcome.status !== "rejected") return;
      const message = outcome.reason instanceof Error ? outcome.reason.message : "Não foi possível concluir.";
      error(`${selectedItems[i].name}: ${message}`);
    });

    queryClient.invalidateQueries({ queryKey: ["events", "addable"] });
    reset();
    onDone();
  }, [user, selectedItems, addMembers, createEntryInvite, success, error, queryClient, reset, onDone]);

  return {
    search,
    setSearch,
    page,
    setPage,
    results,
    totalPages,
    isLoading: query.isLoading || query.isFetching,
    isError: query.isError,
    errorMessage: query.error?.message,
    selectedIds,
    selectedItems,
    toggle,
    reset,
    submit,
    isSubmitting: addMembers.isPending || createEntryInvite.isPending,
  };
}

export default useAddUserToEventBehavior;
