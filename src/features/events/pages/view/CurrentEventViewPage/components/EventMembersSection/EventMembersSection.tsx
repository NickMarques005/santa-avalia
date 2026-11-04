import React, { useCallback, useEffect, useMemo, useState } from "react";
import clsx from "clsx";
import ContentGroup from "@/shared/components/composition/group/ContentGroup";
import BaseGrid from "@/shared/components/display/grid/BaseGrid";
import UserProfileCard from "@/features/user/components/_cards/UserProfileCard";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import Button from "@/shared/components/controls/toggle/button/Button";
import ToggleChip from "@/shared/components/filter/ToggleChip";
import { LuUsers, LuUserX, LuRefreshCw } from "react-icons/lu";
import {
  EVENT_MEMBERS_LIST_PAGE_SIZE,
  useGetEventMembersList,
} from "@/features/events/services/useGetEventMembersList.api";
import type { EventMember } from "@/features/events/types/event.types";
import type { AppUser } from "@/features/user/types/user.types";
import type { EventRole } from "@/features/events/types/event.structure.types";
import styles from "./EventMembersSection.module.scss";

const ROLE_LABELS: Record<EventRole, string> = {
  organizador: "Organizadores",
  administrador: "Administradores",
  gerente: "Gerentes",
  avaliador: "Avaliadores",
};

// Ordem de exibição dos chips
const ROLE_ORDER: EventRole[] = [
  "organizador",
  "administrador",
  "gerente",
  "avaliador",
];

interface EventMembersSectionProps {
  eventId: string | null;
  onView?: (id: string, username: string) => void;
  onAddToEvent?: (user: AppUser) => void;
}

const toAppUser = (m: EventMember): AppUser => m as unknown as AppUser;

const EventMembersSection: React.FC<EventMembersSectionProps> = ({
  eventId,
  onView,
  onAddToEvent,
}) => {
  const [page, setPage] = useState(1);
  const [selectedRoles, setSelectedRoles] = useState<EventRole[]>([]);

  // Paginação e filtro de roles resolvidos no servidor — só a página atual
  // (15 itens) trafega; contagens por categoria vêm em meta.counts.
  const query = useGetEventMembersList({ eventId, page, roles: selectedRoles });

  const members = query.data?.data ?? [];
  const counts = query.data?.meta?.counts;
  const filteredTotal = query.data?.total ?? 0;
  const totalPages = Math.max(
    1,
    Math.ceil(filteredTotal / EVENT_MEMBERS_LIST_PAGE_SIZE),
  );

  const totalMembers = useMemo(
    () =>
      Object.values(counts ?? {}).reduce<number>((sum, n) => sum + (n ?? 0), 0),
    [counts],
  );

  // Chips: categorias com membros (ordem fixa) + as selecionadas, pra sempre
  // dar pra desmarcar. As contagens não mudam com a seleção.
  const chipRoles = ROLE_ORDER.filter(
    (role) => (counts?.[role] ?? 0) > 0 || selectedRoles.includes(role),
  );

  const hasFilter = selectedRoles.length > 0;

  // Placeholder = dados da página/filtro anterior enquanto a nova busca roda
  const isReloading = query.isFetching && query.isPlaceholderData;

  const toggleRole = useCallback((role: EventRole) => {
    setSelectedRoles((prev) =>
      prev.includes(role) ? prev.filter((r) => r !== role) : [...prev, role],
    );
    setPage(1);
  }, []);

  const clearFilters = useCallback(() => {
    setSelectedRoles([]);
    setPage(1);
  }, []);

  // Página deixou de existir (ex.: membros removidos por outro cliente)
  useEffect(() => {
    if (query.data && !query.isPlaceholderData && page > totalPages) {
      setPage(totalPages);
    }
  }, [query.data, query.isPlaceholderData, page, totalPages]);

  const emptyComponent =
    query.isError && !query.data ? (
      <EmptyStateFallback
        icon={<LuUserX />}
        title="Não foi possível carregar os membros"
        description="Verifique sua conexão e tente novamente."
        size="medium"
        cta={
          <Button
            type="button"
            variant="outline"
            scheme="neutral"
            size="sm"
            leftIcon={LuRefreshCw}
            onClick={() => query.refetch()}
          >
            Tentar novamente
          </Button>
        }
      />
    ) : hasFilter ? (
      <EmptyStateFallback
        icon={<LuUsers />}
        title="Nenhum membro encontrado"
        description="Nenhum membro corresponde aos filtros selecionados."
        size="medium"
        cta={
          <Button
            type="button"
            variant="outline"
            scheme="neutral"
            size="sm"
            onClick={clearFilters}
          >
            Limpar filtros
          </Button>
        }
      />
    ) : (
      <EmptyStateFallback
        icon={<LuUsers />}
        title="Nenhum membro"
        description="Este evento ainda não possui membros adicionados."
        size="medium"
      />
    );

  return (
    <ContentGroup
      title="Membros do Evento"
      groupIcon={<LuUsers color="currentColor" />}
      groupIconSize={18}
      hasDivider={false}
      className={styles.wrapper}
      smallContent={
        totalMembers > 0 && (
          <span
            className={styles.countBadge}
            aria-label={`${totalMembers} membros no evento`}
          >
            <span className={styles.countIcon} aria-hidden="true">
              <LuUsers />
            </span>
            <div className={styles.countInfo}>
              <span className={styles.countValue}>{totalMembers}</span>
              <span className={styles.countLabel}>
                {totalMembers === 1 ? "membro" : "membros"}
              </span>
            </div>
          </span>
        )
      }
    >
      {chipRoles.length > 0 && (
        <div className={styles.summaryBar}>
          <div
            className={styles.roleChips}
            role="group"
            aria-label="Filtrar membros por função"
          >
            {chipRoles.map((role) => (
              <ToggleChip
                key={role}
                className={styles[role]}
                label={ROLE_LABELS[role]}
                count={counts?.[role] ?? 0}
                selected={selectedRoles.includes(role)}
                onToggle={() => toggleRole(role)}
              />
            ))}
          </div>

          {hasFilter && (
            <button
              type="button"
              className={styles.clearButton}
              onClick={clearFilters}
            >
              Limpar filtros
            </button>
          )}
        </div>
      )}

      <BaseGrid<EventMember>
        items={members}
        renderCard={(member) => (
          <UserProfileCard
            user={toAppUser(member)}
            variant="grid"
            onView={onView}
            onAddToEvent={onAddToEvent}
            isEventOrganizer={!!member.isOrganizer}
          />
        )}
        minCardWidth={180}
        maxColumns={6}
        gap={10}
        initialLoading={query.isLoading}
        reloadLoading={isReloading}
        wrapperClassName={clsx(isReloading && styles.reloading)}
        usePagination
        currentPage={page}
        totalPages={totalPages}
        onPageChange={setPage}
        paginationSize="sm"
        emptyComponent={emptyComponent}
      />
    </ContentGroup>
  );
};

export default EventMembersSection;
