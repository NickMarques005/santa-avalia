import React, { useState } from "react";
import clsx from "clsx";
import { LuChevronLeft, LuChevronRight, LuFilter, LuFolder } from "react-icons/lu";
import { FaArrowDownWideShort } from "react-icons/fa6";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";
import FilterSheet, {
  FilterSheetSection,
  FilterSheetSelect,
  FilterSheetTrigger,
} from "@/shared/components/composition/control/FilterSheet";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";
import { useSimpleToggle } from "@/shared/hooks/toggle/useSimpleToggle";
import { useGetPostEventProjects } from "@/features/events/subfeatures/live/services";
import type { PostEventProjectCoverage, PostEventProjectSort } from "@/features/events/types/event.postEvent.types";
import { COVERAGE_DISPLAY, FLAG_DISPLAY, formatScore } from "../../helpers/postEventDisplay.helper";
import PostEventPill from "../PostEventPill";
import ProjectCoverAvatar from "@/shared/components/display/ranking/ProjectCoverAvatar";
import styles from "./PostEventProjectsSection.module.scss";

interface PostEventProjectsSectionProps {
  eventId: string;
  // `null` = a linha não navega (sem acesso aos recursos do evento).
  onOpenProject: ((projectId: string) => void) | null;
}

const PAGE_SIZE = 10;

const SCORE_SORT_OPTIONS: { label: string; value: PostEventProjectSort }[] = [
  { label: "Maiores notas (1º → último)", value: "rank" },
  { label: "Menores notas (último → 1º)", value: "rankDesc" },
];
const NAME_SORT_OPTIONS: { label: string; value: PostEventProjectSort }[] = [
  { label: "Nome: A → Z", value: "nameAsc" },
  { label: "Nome: Z → A", value: "nameDesc" },
];

// Pódio (1º ouro, 2º prata, 3º bronze) vira medalha circular; do 4º em diante, só o número.
const RankBadge: React.FC<{ rank: number | null; tied: boolean }> = ({ rank, tied }) => {
  if (rank == null) return <span className={styles.rankEmpty}>—</span>;
  const label = tied ? `${rank}º lugar (empate)` : `${rank}º lugar`;
  return (
    <span className={clsx(styles.rankBadge, rank <= 3 && styles.rankMedal, rank <= 3 && styles[`rank${rank}`])} title={label} aria-label={label}>
      {rank}
      {tied && <span className={styles.rankTie} aria-hidden="true">=</span>}
    </span>
  );
};

const PostEventProjectsSection: React.FC<PostEventProjectsSectionProps> = ({ eventId, onOpenProject }) => {
  const { isMobileLargeDown } = useResponsive();
  const filterSheet = useSimpleToggle(false);
  const { search, debouncedSearch, onSearchChange } = useSearchInput({ debounceMs: 300 });
  const [coverage, setCoverage] = useState<PostEventProjectCoverage | undefined>();
  const [sort, setSort] = useState<PostEventProjectSort>("rank");
  const [page, setPage] = useState(1);

  const query = { search: debouncedSearch.trim() || undefined, coverage, sort, page, pageSize: PAGE_SIZE };
  const { data, isLoading, error } = useGetPostEventProjects(eventId, query, true);

  // Sem visão do resultado não há nota: só ordenação por nome (o back também cai pra nome).
  const canSortByScore = data?.canViewResults ?? true;
  const sortOptions = canSortByScore ? [...SCORE_SORT_OPTIONS, ...NAME_SORT_OPTIONS] : NAME_SORT_OPTIONS;
  const selectedSort = canSortByScore || sort.startsWith("name") ? sort : "nameAsc";
  const coverageOptions = (Object.keys(COVERAGE_DISPLAY) as PostEventProjectCoverage[]).map((key) => ({
    value: key,
    label: data ? `${COVERAGE_DISPLAY[key].label} (${data.coverageCounts[key]})` : COVERAGE_DISPLAY[key].label,
  }));

  const totalProjects = data ? Object.values(data.coverageCounts).reduce((sum, count) => sum + count, 0) : null;
  const pageCount = data ? Math.max(1, Math.ceil(data.total / data.pageSize)) : 1;
  const first = data && data.total > 0 ? (data.page - 1) * data.pageSize + 1 : 0;
  const last = data ? Math.min(data.page * data.pageSize, data.total) : 0;

  const renderRows = () => {
    if (isLoading) return <p className={styles.state}>Carregando projetos…</p>;
    if (error) return <p className={styles.state}>Não foi possível carregar os projetos agora.</p>;
    if (!data || data.items.length === 0) return <p className={styles.state}>Nenhum projeto encontrado.</p>;

    return (
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.rankCol} aria-label="Colocação" />
              <th>Projeto</th>
              <th>Avaliações feitas</th>
              <th>Status</th>
              <th>Nota consolidada</th>
              <th>Sinalização</th>
            </tr>
          </thead>
          <tbody>
            {data.items.map((row) => {
              const status = COVERAGE_DISPLAY[row.coverage];
              const flags = row.flags.filter((flag) => flag !== "unrated");
              return (
                <tr
                  key={row.projectId}
                  className={clsx(onOpenProject && styles.clickable)}
                  onClick={onOpenProject ? () => onOpenProject(row.projectId) : undefined}
                >
                  <td className={styles.rankCol}>
                    <RankBadge rank={row.rank} tied={row.tied} />
                  </td>
                  <td>
                    <span className={styles.project}>
                      <ProjectCoverAvatar image={row.projectImage} size="sm" />
                      <span className={styles.name} title={row.projectName}>
                        {row.projectName}
                      </span>
                    </span>
                  </td>
                  <td className={styles.numeric}>
                    {row.completedEvaluations} / {row.totalEvaluations}
                  </td>
                  <td>
                    <PostEventPill label={status.label} tone={status.tone} />
                  </td>
                  <td className={styles.numeric}>
                    {row.score != null ? (
                      <span className={styles.scoreCell}>
                        <strong className={styles.score}>{formatScore(row.score)}</strong>
                        <span className={styles.scoreTrack} aria-hidden="true">
                          <span
                            className={styles.scoreFill}
                            style={{ width: `${Math.min(100, (row.score / (row.maxScore || 1)) * 100)}%` }}
                          />
                        </span>
                      </span>
                    ) : data.canViewResults ? (
                      <span className={styles.noScore} title="Nenhuma avaliação com nota foi concluída: o projeto fica fora do ranking.">
                        Sem nota
                      </span>
                    ) : (
                      <span className={styles.empty}>—</span>
                    )}
                  </td>
                  <td>
                    {flags.length > 0 ? (
                      <span className={styles.flags}>
                        {flags.map((flag) => (
                          <PostEventPill
                            key={flag}
                            label={FLAG_DISPLAY[flag].label}
                            tone={FLAG_DISPLAY[flag].tone}
                            title={FLAG_DISPLAY[flag].title}
                          />
                        ))}
                      </span>
                    ) : (
                      <span className={styles.empty}>—</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    );
  };

  return (
    <PageSectionCard
      title="Por projeto"
      description="Consulte a cobertura de avaliações, notas consolidadas e possíveis divergências."
      icon={LuFolder}
      hasDivider={false}
      variant="plain"
    >
      <div className={styles.panel}>
        <header className={styles.panelHeader}>
          <h4 className={styles.panelTitle}>Visão detalhada dos projetos</h4>
          {totalProjects != null && (
            <span className={styles.panelCount}>
              {totalProjects} {totalProjects === 1 ? "projeto" : "projetos"}
            </span>
          )}
        </header>

        <div className={styles.panelBody}>
          <div className={clsx(styles.controls, isMobileLargeDown && styles.controlsMobile)}>
            <SearchDynamicInputField
              className={styles.search}
              value={search}
              onChange={(value) => {
                onSearchChange(value);
                setPage(1);
              }}
              placeholder="Buscar projeto..."
              aria-label="Buscar projeto"
              variant="filled"
              inputSize="md"
            />
            {isMobileLargeDown ? (
              <FilterSheetTrigger onOpen={filterSheet.open} activeCount={coverage ? 1 : 0} />
            ) : (
              <div className={styles.filters}>
                <SelectDropdown<PostEventProjectCoverage>
                  options={coverageOptions}
                  selected={coverage}
                  showClearOption
                  clearOptionLabel="Todos os status"
                  placeholder="Todos os status"
                  icon={LuFilter}
                  dropdownMaxWidth={220}
                  onChange={(value) => {
                    setCoverage(value);
                    setPage(1);
                  }}
                />
                <SelectDropdown<PostEventProjectSort>
                  options={sortOptions}
                  selected={selectedSort}
                  icon={FaArrowDownWideShort}
                  dropdownMaxWidth={260}
                  onChange={(value) => {
                    setSort(value);
                    setPage(1);
                  }}
                />
              </div>
            )}
          </div>

          {isMobileLargeDown && (
            <FilterSheet
              subject="Projetos"
              open={filterSheet.isOpen}
              onClose={filterSheet.close}
              onReset={() => {
                setCoverage(undefined);
                setSort("rank");
                setPage(1);
              }}
              resetDisabled={!coverage && sort === "rank"}
            >
              <FilterSheetSection title="Status">
                <FilterSheetSelect<PostEventProjectCoverage>
                  options={coverageOptions}
                  selected={coverage}
                  allLabel="Todos os status"
                  onChange={(value) => {
                    setCoverage(value);
                    setPage(1);
                  }}
                />
              </FilterSheetSection>
              <FilterSheetSection title="Ordenar por">
                <FilterSheetSelect<PostEventProjectSort>
                  options={sortOptions}
                  selected={selectedSort}
                  onChange={(value) => {
                    if (!value) return;
                    setSort(value);
                    setPage(1);
                  }}
                />
              </FilterSheetSection>
            </FilterSheet>
          )}

          {renderRows()}

          {data && data.total > 0 && (
            <div className={styles.footer}>
              <span>
                Mostrando {first}–{last} de {data.total} projetos
              </span>
              <div className={styles.pager}>
                <button
                  type="button"
                  aria-label="Página anterior"
                  disabled={page <= 1}
                  onClick={() => setPage((value) => value - 1)}
                >
                  <LuChevronLeft size={14} />
                </button>
                <span>
                  {data.page} / {pageCount}
                </span>
                <button
                  type="button"
                  aria-label="Próxima página"
                  disabled={page >= pageCount}
                  onClick={() => setPage((value) => value + 1)}
                >
                  <LuChevronRight size={14} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </PageSectionCard>
  );
};

export default PostEventProjectsSection;
