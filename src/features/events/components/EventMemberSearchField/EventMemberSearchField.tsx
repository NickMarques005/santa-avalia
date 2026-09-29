import React, { useEffect, useMemo, useState } from "react";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import SearchMemberOptionCard from "@/features/user/components/_cards/SearchMemberOptionCard";
import BaseList from "@/shared/components/display/list/BaseList";
import { useGetEventMembers } from "@/features/events/services/useGetEventMembers.api";
import { getEffectiveEventPermission } from "@/shared/utils/permissions/getEffectiveEventPermission";
import type { EventRole } from "@/features/events/types/event.structure.types";
import { EventMemberSearchFieldProps } from "./types";
import styles from "./EventMemberSearchField.module.scss";

// Busca de membros do evento com filtro server-side de verdade
// (useGetEventMembers já suporta `search`, ver useGetEventMembers.api.ts) —
// já chega paginado (BaseList, resultsLimit por página) desde a abertura,
// sem exigir que o usuário digite antes de ver candidatos — o endpoint já
// é escopado ao evento e paginado, não é busca global custosa. Usado hoje
// pra designar avaliadores de um FormAssignment
// (EditFormAssignmentFloatingPanel); reaproveitável em qualquer outro fluxo
// que precise "buscar e adicionar 1 membro do evento".
const EventMemberSearchField: React.FC<EventMemberSearchFieldProps> = ({
  eventId,
  onSelect,
  excludedIds,
  disabled,
  placeholder = "Buscar por nome, username ou email...",
  resultsLimit = 6,
  requiredPermission,
  eventRoleOverrides,
}) => {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const trimmed = search.trim();

  // Muda o termo de busca, volta pra página 1 — evita cair numa página
  // vazia de um filtro anterior.
  useEffect(() => {
    setPage(1);
  }, [trimmed]);

  const membersQuery = useGetEventMembers({
    eventId,
    search: trimmed || undefined,
    page,
    limit: resultsLimit,
    enabled: !!eventId && !disabled,
  });
  // Filtro client-side por permissão efetiva (canGrade etc.) — o endpoint de
  // membros não sabe filtrar por permissão (papel + overrides do evento), só
  // por role fixo, então a exclusão de quem não pode ter esse resultado
  // designado acontece aqui. totalPages abaixo ainda reflete o total
  // não-filtrado retornado pelo servidor, então uma página pode aparecer com
  // menos itens (ou nenhum) do que resultsLimit quando o filtro é aplicado.
  const results = useMemo(() => {
    const data = membersQuery.data?.data ?? [];
    if (!requiredPermission) return data;
    return data.filter((member) =>
      getEffectiveEventPermission(member.role as EventRole, requiredPermission, {
        isOrganizer: member.isOrganizer,
        eventRoleOverrides,
      }),
    );
  }, [membersQuery.data, requiredPermission, eventRoleOverrides]);
  const totalPages = Math.max(1, Math.ceil((membersQuery.data?.total ?? 0) / resultsLimit));

  const handleSelect = (member: (typeof results)[number]) => {
    onSelect(member);
  };

  return (
    <div className={styles.field}>
      <SearchDynamicInputField
        value={search}
        onChange={setSearch}
        placeholder={placeholder}
        inputSize="sm"
        variant="filled"
        disabled={disabled}
      />
      <div className={styles.results}>
        <BaseList
          items={results}
          initialLoading={membersQuery.isLoading}
          renderItem={(member) => (
            <SearchMemberOptionCard
              user={member}
              onAdd={handleSelect}
              excluded={excludedIds?.has(member.id)}
              compact
            />
          )}
          emptyComponent={
            <span className={styles.noResults}>
              {trimmed
                ? "Nenhum membro encontrado."
                : "Nenhum membro disponível neste evento."}
            </span>
          }
          gap={4}
          usePagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={setPage}
          paginationSize="sm"
        />
      </div>
    </div>
  );
};

export default EventMemberSearchField;
