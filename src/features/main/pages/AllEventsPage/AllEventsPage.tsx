import React, { useMemo } from "react";
import styles from "./AllEventsPage.module.scss";
import AppRouteBreadcrumb from "@/shared/components/navigation/breadcrumb/AppRouteBreadcrumb";
import AllEventsControls from "./components/AllEventsControls/AllEventsControls";
import AllEventsGrid from "./components/AllEventsGrid/AllEventsGrid";
import { useAllEventsFilters } from "./hooks/useAllEventsFilters";
import { useAllEventsSearch } from "./hooks/useAllEventsSearch";
import { useAllEventsPagination } from "./hooks/useAllEventsPagination";
import { PublicEventItem } from "@/shared/types/features/event/event.item.types";
import {
  mockInProgressEvents,
  mockUpcomingEvents,
  mockCompletedPublicEvents,
} from "@/shared/mocks/publicEventsMockData";
import { LuCalendarDays } from "react-icons/lu";

// ─── Dataset local (substituir por chamada de API futuramente) ────────────────
const ALL_PUBLIC_EVENTS: PublicEventItem[] = [
  ...mockInProgressEvents,
  ...mockUpcomingEvents,
  ...mockCompletedPublicEvents,
];

function getEventDate(event: PublicEventItem): Date {
  if (event.startDate) {
    const d = new Date(event.startDate);
    if (!isNaN(d.getTime())) return d;
  }
  return new Date(0);
}

const AllEventsPage: React.FC = () => {
  // Todos os hooks lêem/escrevem diretamente na URL — sem estado local
  const { statusFilter, sortBy, handleStatusChange, handleSortChange } =
    useAllEventsFilters();

  const { searchQuery, handleSearchChange, applySearch } =
    useAllEventsSearch();

  // Pipeline local: filtro → busca → ordenação
  // Quando migrar para API, este useMemo some e os params vão direto para o fetch
  const processedEvents = useMemo(() => {
    let events = [...ALL_PUBLIC_EVENTS];

    if (statusFilter !== "all") {
      events = events.filter((e) => e.status === statusFilter);
    }

    events = applySearch(events);

    switch (sortBy) {
      case "dateAsc":
        events.sort((a, b) => getEventDate(a).getTime() - getEventDate(b).getTime());
        break;
      case "dateDesc":
        events.sort((a, b) => getEventDate(b).getTime() - getEventDate(a).getTime());
        break;
      case "nameAsc":
        events.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "nameDesc":
        events.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case "members":
        events.sort((a, b) => (b.memberCount ?? 0) - (a.memberCount ?? 0));
        break;
    }

    return events;
  }, [statusFilter, sortBy, applySearch]);

  // Paginação — currentPage vem da URL (?page=N), resetPage não existe mais
  const { currentPage, totalPages, paginatedEvents, handlePageChange } =
    useAllEventsPagination(processedEvents);

  const isSearchActive = searchQuery.trim().length > 0;

  const PAGE_TITLE_MAP: Record<typeof statusFilter, string> = {
    all: "Explorar Eventos",
    in_progress: "Eventos em Andamento",
    upcoming: "Próximos Eventos",
    completed: "Eventos Concluídos",
  };

  const PAGE_DESCRIPTION_MAP: Record<typeof statusFilter, string> = {
    all: "Encontre eventos acadêmicos, hackathons e muito mais.",
    in_progress: "Eventos acontecendo agora.",
    upcoming: "Confira o que está por vir.",
    completed: "Veja os eventos que já aconteceram.",
  };

  return (
    <div className={styles.mainContainer}>
      {/* Cabeçalho */}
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
            <span className={styles.eventCount}>
              <LuCalendarDays className={styles.icon} />
              {processedEvents.length} evento{processedEvents.length !== 1 ? "s" : ""} encontrado{processedEvents.length !== 1 ? "s" : ""}
            </span>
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
            events={paginatedEvents}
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