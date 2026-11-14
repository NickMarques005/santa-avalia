import { useEffect, useMemo, useState } from "react";
import useDebouncedValue from "@/shared/hooks/time/delay/useDebounceValue";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { getErrorMessage } from "@/shared/utils/error/getErrorMessage";
import { useSearchCollaboratorsPaginated } from "@/features/user/services/useSearchCollaboratorsPaginated.api";
import { usePresentationParticipant } from "@/features/presentations/services/presentation.api";
import type { AppUser } from "@/features/user/types/user.types";

const PAGE_SIZE = 5;

type UserMap = Map<string, AppUser>;

interface UseAddPresentationMembersParams {
  presentationId: string;
  participantIds: string[];
  isOpen: boolean;
  onClose: () => void;
}

const toggleUser = (map: UserMap, user: AppUser): UserMap => {
  const next = new Map(map);
  if (next.has(user.id)) next.delete(user.id);
  else next.set(user.id, user);
  return next;
};

// Busca paginada + seleção (um a um ou em modo "Selecionar") + envio em lote numa única requisição.
export const useAddPresentationMembers = ({ presentationId, participantIds, isOpen, onClose }: UseAddPresentationMembersParams) => {
  const { success, error } = useRequestToast();
  const participantMutation = usePresentationParticipant();

  // ── Busca ──
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebouncedValue(search.trim(), 300);
  const [page, setPage] = useState(1);
  useEffect(() => setPage(1), [debouncedSearch]);

  const query = useSearchCollaboratorsPaginated({ search: debouncedSearch, page, limit: PAGE_SIZE, enabled: isOpen });
  const results = query.data?.data ?? [];
  const total = query.data?.total ?? 0;
  const totalPages = total > 0 ? Math.ceil(total / (query.data?.limit ?? PAGE_SIZE)) : 1;

  // ── Seleção ──
  const [selected, setSelected] = useState<UserMap>(new Map());
  const [selectionMode, setSelectionMode] = useState(false);
  const [picks, setPicks] = useState<UserMap>(new Map());

  const participantSet = useMemo(() => new Set(participantIds), [participantIds]);
  // Quem já participa ou já foi escolhido fica travado no card ("Já adicionado").
  const lockedIds = useMemo(() => new Set([...participantIds, ...selected.keys()]), [participantIds, selected]);
  const pickedIds = useMemo(() => new Set(picks.keys()), [picks]);
  const selectedUsers = useMemo(() => [...selected.values()], [selected]);

  const toggleSelect = (user: AppUser) => {
    if (!participantSet.has(user.id)) setSelected((prev) => toggleUser(prev, user));
  };
  const togglePick = (user: AppUser) => {
    if (!participantSet.has(user.id)) setPicks((prev) => toggleUser(prev, user));
  };
  const removeSelected = (userId: string) =>
    setSelected((prev) => {
      const next = new Map(prev);
      next.delete(userId);
      return next;
    });

  const cancelSelection = () => {
    setSelectionMode(false);
    setPicks(new Map());
  };
  const confirmSelection = () => {
    setSelected((prev) => new Map([...prev, ...picks]));
    cancelSelection();
  };

  // ── Fechar / enviar ──
  const close = () => {
    setSearch("");
    setSelected(new Map());
    cancelSelection();
    onClose();
  };

  const submit = async () => {
    const userIds = [...selected.keys()];
    try {
      await participantMutation.mutateAsync({ presentationId, action: "add", userIds });
      success(
        userIds.length === 1 ? `${selectedUsers[0].name} foi adicionado.` : `${userIds.length} membros foram adicionados.`,
        "Membros adicionados",
      );
      close();
    } catch (e) {
      error(getErrorMessage(e, "Não foi possível adicionar os membros."));
    }
  };

  return {
    search,
    setSearch,
    results,
    isSearching: query.isFetching,
    page,
    setPage,
    totalPages,
    lockedIds,
    toggleSelect,
    selectionMode,
    enterSelectionMode: () => setSelectionMode(true),
    cancelSelection,
    confirmSelection,
    pickedIds,
    togglePick,
    pickedCount: picks.size,
    selectedUsers,
    removeSelected,
    close,
    submit,
    isSubmitting: participantMutation.isPending,
  };
};
