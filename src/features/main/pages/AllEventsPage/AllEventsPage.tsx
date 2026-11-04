import React from "react";
import styles from "./AllEventsPage.module.scss";
import AppRouteBreadcrumb from "@/shared/components/navigation/breadcrumb/AppRouteBreadcrumb";
import AllEventsControls from "./components/AllEventsControls/AllEventsControls";
import AllEventsGrid from "./components/AllEventsGrid/AllEventsGrid";
import { useAllEventsFilters } from "./hooks/useAllEventsFilters";
import { useAllEventsSearch } from "./hooks/useAllEventsSearch";
import {
  ITEMS_PER_PAGE,
  useAllEventsPageParam,
  useAllEventsPagination,
} from "./hooks/useAllEventsPagination";
import { usePublicEventsList } from "@/features/events/services/public";
import type { PublicEventStatusFilter } from "@/features/events/types/event-controls.types";
import { usePageTitle } from "@/shared/hooks/ui/usePageTitle";
import { LuCalendarDays } from "react-icons/lu";

const PAGE_TITLE_MAP: Record<PublicEventStatusFilter, string> = {
  all: "Explorar Eventos",
  in_progress: "Eventos em Andamento",
  upcoming: "Próximos Eventos",
  completed: "Eventos Concluídos",
};

const PAGE_DESCRIPTION_MAP: Record<PublicEventStatusFilter, string> = {
  all: "Encontre eventos acadêmicos, hackathons e muito mais.",
  in_progress: "Eventos acontecendo agora.",
  upcoming: "Confira o que está por vir.",
  completed: "Veja os eventos que já aconteceram.",
};

const AllEventsPage: React.FC = () => {
  // Todos os hooks lêem/escrevem diretamente na URL — sem estado local
  const { statusFilter, sortBy, handleStatusChange, handleSortChange } =
    useAllEventsFilters();

  const { searchQuery, appliedSearch, handleSearchChange } =
    useAllEventsSearch();

  const page = useAllEventsPageParam();

  // Filtro, busca (sem acento), ordenação e paginação são todos do backend (`GET public/events`).
  // `isPending` (e não `isLoading`): a query só dispara depois da sessão global resolver (`usePublicQueryScope`).
  const { data, isPending, isFetching, isError, error, refetch } = usePublicEventsList({
    page,
    limit: ITEMS_PER_PAGE,
    search: appliedSearch,
    status: statusFilter,
    sort: sortBy,
  });

  const events = data?.data ?? [];
  const total = data?.total;

  const { currentPage, totalPages, handlePageChange } = useAllEventsPagination(total);

  const isSearchActive = appliedSearch.trim().length > 0;

  usePageTitle(PAGE_TITLE_MAP[statusFilter]);

  return (
    <div className={styles.mainContainer}>
      <div className={styles.headerWrapper}>
        <div className={styles.header}>
          <div className={styles.topRow}>
            <AppRouteBreadcrumb
              size="sm"
              labelMap={{ eventos: "Eventos", explorar: "Explorar" }}
              prefix={{ to: "/", label: "Home" }}
            />
          </div>

          <div className={styles.headerInfo}>
            <div className={styles.titleContainer}>
              <h1 className={styles.title}>{PAGE_TITLE_MAP[statusFilter]}</h1>
              <p className={styles.description}>{PAGE_DESCRIPTION_MAP[statusFilter]}</p>
            </div>
            {total !== undefined && (
              <span className={styles.eventCount}>
                <LuCalendarDays className={styles.icon} />
                {total} evento{total !== 1 ? "s" : ""} encontrado{total !== 1 ? "s" : ""}
              </span>
            )}
          </div>

          <div className={styles.controlsBox}>
            <AllEventsControls
              statusFilter={statusFilter}
              onStatusChange={handleStatusChange}
              sortBy={sortBy}
              onSortChange={handleSortChange}
              searchQuery={searchQuery}
              onSearchChange={handleSearchChange}
            />
          </div>
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.contentGridBox}>
          <AllEventsGrid
            events={events}
            isLoading={isPending}
            isFetching={isFetching}
            isError={isError}
            error={error}
            onRetry={() => refetch()}
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
            isSearchActive={isSearchActive}
          />
        </div>
      </div>
    </div>
  );
};

export default AllEventsPage;
