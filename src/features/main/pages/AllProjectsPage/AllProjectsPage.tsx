import React from "react";
import styles from "./AllProjectsPage.module.scss";
import AppRouteBreadcrumb from "@/shared/components/navigation/breadcrumb/AppRouteBreadcrumb";
import { LuFolder } from "react-icons/lu";
import { useAllProjectsSearch } from "./hooks/useAllProjectsSearch";
import { useAllProjectsFilters } from "./hooks/useAllProjectsFilters";
import {
  PROJECTS_PER_PAGE,
  useAllProjectsPageParam,
  useAllProjectsPagination,
} from "./hooks/useAllProjectsPagination";
import AllProjectsControls from "./components/AllProjectsControls";
import AllProjectsGrid from "./components/AllProjectsGrid";
import { usePublicProjectsList } from "@/features/projects/services/public";
import type { ProjectSortType } from "@/features/projects/types/project-controls.types";
import { usePageTitle } from "@/shared/hooks/ui/usePageTitle";

const AllProjectsPage: React.FC = () => {
  // Todos os hooks lêem/escrevem diretamente na URL — sem estado local
  const {
    sortBy,
    selectedEventSlugs,
    disciplineId,
    handleSortChange,
    handleEventFilterChange,
    handleDisciplineClear,
  } = useAllProjectsFilters();

  const { searchQuery, appliedSearch, handleSearchChange } = useAllProjectsSearch();

  const page = useAllProjectsPageParam();

  const { data, isPending, isFetching, isError, error, refetch } = usePublicProjectsList({
    page,
    limit: PROJECTS_PER_PAGE,
    search: appliedSearch,
    eventSlugs: selectedEventSlugs,
    disciplineId: disciplineId || undefined,
    sort: sortBy,
  });

  const projects = data?.data ?? [];
  const total = data?.total;

  // Ordenação realmente aplicada (link antigo com ?sort=gradeDesc cai em dateDesc na lista geral): o select a mostra.
  const appliedSort = (data?.meta?.sort as ProjectSortType | undefined) ?? sortBy;

  const { currentPage, totalPages, handlePageChange } = useAllProjectsPagination(total);

  const isSearchActive =
    appliedSearch.trim().length > 0 || selectedEventSlugs.length > 0 || disciplineId.length > 0;

  usePageTitle("Explorar Projetos");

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
            {total !== undefined && (
              <span className={styles.projectCount}>
                <LuFolder className={styles.icon} />
                {total} projeto{total !== 1 ? "s" : ""} encontrado
                {total !== 1 ? "s" : ""}
              </span>
            )}
          </div>

          <div className={styles.controlsBox}>
            <AllProjectsControls
              sortBy={appliedSort}
              onSortChange={handleSortChange}
              searchQuery={searchQuery}
              onSearchChange={handleSearchChange}
              selectedEventSlugs={selectedEventSlugs}
              onEventFilterChange={handleEventFilterChange}
              disciplineLabel={disciplineId ? data?.meta?.discipline?.name : undefined}
              onDisciplineClear={handleDisciplineClear}
            />
          </div>
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.contentGridBox}>
          <AllProjectsGrid
            projects={projects}
            isLoading={isPending}
            isFetching={isFetching}
            isError={isError}
            error={error}
            onRetry={() => void refetch()}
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
