import React, { useMemo } from "react";
import styles from "./AllProjectsPage.module.scss";
import AppRouteBreadcrumb from "@/shared/components/navigation/breadcrumb/AppRouteBreadcrumb";
import { PublicProjectItemData } from "@/shared/types/features/project/project.item.types";
import { PUBLIC_PROJECTS_MOCK } from "@/shared/mocks/publicProjectsMockData";
import { LuFolder } from "react-icons/lu";
import { useAllProjectsSearch } from "./hooks/useAllProjectsSearch";
import { useAllProjectsFilters } from "./hooks/useAllProjectsFilters";
import { useAllProjectsPagination } from "./hooks/useAllProjectsPagination";
import AllProjectsControls from "./components/AllProjectsControls";
import AllProjectsGrid from "./components/AllProjectsGrid";

// ─── Dataset local (substituir por chamada de API futuramente) ────────────────
const ALL_PUBLIC_PROJECTS: PublicProjectItemData[] = PUBLIC_PROJECTS_MOCK;

const AllProjectsPage: React.FC = () => {
  const { sortBy, selectedEventIds, handleSortChange, handleEventFilterChange } =
    useAllProjectsFilters();

  const { searchQuery, handleSearchChange, applySearch } = useAllProjectsSearch();

  // Pipeline local: filtro por evento → busca → ordenação
  // Quando migrar para API, este useMemo some e os params vão direto para o fetch
  const processedProjects = useMemo(() => {
    let projects = [...ALL_PUBLIC_PROJECTS];

    // Filtro por evento (multi-select)
    if (selectedEventIds.length > 0) {
      projects = projects.filter(
        (p) => p.eventId && selectedEventIds.includes(p.eventId)
      );
    }

    // Busca textual
    projects = applySearch(projects);

    // Ordenação
    switch (sortBy) {
      case "dateDesc":
        projects.sort((a, b) => (b.createdAt ?? "").localeCompare(a.createdAt ?? ""));
        break;
      case "dateAsc":
        projects.sort((a, b) => (a.createdAt ?? "").localeCompare(b.createdAt ?? ""));
        break;
      case "nameAsc":
        projects.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "nameDesc":
        projects.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case "gradeDesc":
        projects.sort((a, b) => (b.avgGrade ?? 0) - (a.avgGrade ?? 0));
        break;
      case "gradeAsc":
        projects.sort((a, b) => (a.avgGrade ?? 0) - (b.avgGrade ?? 0));
        break;
    }

    return projects;
  }, [sortBy, selectedEventIds, applySearch]);

  const { currentPage, totalPages, paginatedProjects, handlePageChange } =
    useAllProjectsPagination(processedProjects);

  const isSearchActive =
    searchQuery.trim().length > 0 || selectedEventIds.length > 0;

  return (
    <div className={styles.mainContainer}>
      {/* Cabeçalho */}
      <div className={styles.headerWrapper}>
        <div className={styles.header}>
          <div className={styles.topRow}>
            <AppRouteBreadcrumb
              size="sm"
              labelMap={{ projetos: "Projetos", todos: "Todos" }}
              prefix={{ to: "/", label: "Home" }}
            />
          </div>

          <div className={styles.headerInfo}>
            <div className={styles.titleContainer}>
              <h1 className={styles.title}>Explorar Projetos</h1>
              <p className={styles.description}>
                Encontre projetos acadêmicos de todos os eventos.
              </p>
            </div>
            <span className={styles.projectCount}>
              <LuFolder className={styles.icon} />
              {processedProjects.length} projeto
              {processedProjects.length !== 1 ? "s" : ""} encontrado
              {processedProjects.length !== 1 ? "s" : ""}
            </span>
          </div>

          <div className={styles.controlsBox}>
            <AllProjectsControls
              sortBy={sortBy}
              onSortChange={handleSortChange}
              searchQuery={searchQuery}
              onSearchChange={handleSearchChange}
              selectedEventIds={selectedEventIds}
              onEventFilterChange={handleEventFilterChange}
            />
          </div>
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.contentGridBox}>
          <AllProjectsGrid
            projects={paginatedProjects}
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

export default AllProjectsPage;