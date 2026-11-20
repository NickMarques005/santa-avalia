import React, { useMemo, useState } from "react";
import clsx from "clsx";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import PillSelectGroup from "@/shared/components/controls/toggle/group/PillSelectGroup";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";
import GenericProgressBar from "@/shared/components/feedback/progress-bar/GenericProgressBar/GenericProgressBar";
import { useNavigationHelper } from "@/shared/hooks/navigation/helper/useNavigationHelper";
import ProjectGroupCard from "@/features/projects/components/_cards/ProjectGroupCard";
import EventResourceStatusBadge from "@/features/events/components/EventResourceStatusBadge";
import { getPresentationProjectStatusDisplay } from "@/features/presentations/helpers/presentationProjectStatusDisplay";
import {
  useListPresentationProjectProgress,
  type PresentationProgressSort,
} from "@/features/presentations/services/presentation.api";
import type {
  Presentation,
  PresentationProject,
} from "@/features/presentations/types/presentation.types";
import { evaluationPath } from "../../helpers/presentationEvaluation.helpers";
import { presentationTimerMinutes } from "@/features/presentations/helpers/presentationTimer";
import ListPager from "@/shared/components/navigation/pagination/ListPager";
import PresentationFormProgressItem from "./components/PresentationFormProgressItem";
import styles from "./PresentationProjectProgressSection.module.scss";
import { PROJECT_PROGRESS_PAGE_SIZE as PAGE_SIZE } from "../../hooks/usePresentationGeneralInitialLoading";


const SORT_OPTIONS: { value: PresentationProgressSort; label: string }[] = [
  { value: "order", label: "Ordem da apresentação" },
  { value: "least", label: "Menos enviadas primeiro" },
];

interface PresentationProjectProgressSectionProps {
  presentation: Presentation;
  projects: PresentationProject[];
}

// Gestão: andamento de cada projeto — o mesmo card recolhível do live (projeto → formulários → avaliadores).
// Paginado no servidor POR PROJETO (8 por página): todos os formulários de um projeto chegam juntos.
const PresentationProjectProgressSection: React.FC<
  PresentationProjectProgressSectionProps
> = ({ presentation, projects }) => {
  const { navigateTo } = useNavigationHelper();
  const [sort, setSort] = useState<PresentationProgressSort>("order");
  const [page, setPage] = useState(1);
  const { data, isLoading, isPlaceholderData } =
    useListPresentationProjectProgress(presentation.id, {
      page,
      sort,
      limit: PAGE_SIZE,
      live: presentation.status === "in_progress",
    });
  const items = data?.data ?? [];
  const meta = data?.meta;
  const projectById = useMemo(
    () => new Map(projects.map((p) => [p.id, p])),
    [projects],
  );

  const changeSort = (next: PresentationProgressSort) => {
    setSort(next);
    setPage(1);
  };

  const totals = meta?.counts;

  return (
    <CustomWrapper fullHeight={false}>
      <ContentSection
        title="Andamento por projeto"
        description={
          totals
            ? `${totals.submitted} de ${totals.total} ${totals.total === 1 ? "avaliação enviada" : "avaliações enviadas"}. Abra um projeto para ver cada avaliador.`
            : "Quem já enviou a avaliação de cada projeto."
        }
        headerSmallContent={
          (meta?.total ?? 0) > 1 ? (
            <PillSelectGroup
              size="sm"
              options={SORT_OPTIONS}
              value={sort}
              onChange={changeSort}
              name="Ordenar projetos"
            />
          ) : undefined
        }
      >
        {isLoading ? (
          <BaseLoader />
        ) : (
          <div
            className={clsx(styles.list, styles.scroll)}
            aria-busy={isPlaceholderData}
          >
            {items.map(({ projectId, submitted, total, evaluations, openFormIds }) => {
              const project = projectById.get(projectId);
              // Um item por formulário com avaliação ou ainda aberto (ninguém pegou), na ordem dos forms do projeto.
              const forms = (project?.forms ?? [])
                .map((form) => ({
                  form,
                  rows: evaluations.filter((item) => item.formId === form.id),
                }))
                .filter(({ form, rows }) => rows.length > 0 || openFormIds.includes(form.id));
              return (
                <ProjectGroupCard
                  key={projectId}
                  name={project?.name ?? "Projeto"}
                  imageUrl={project?.image?.url}
                  defaultExpanded={projectId === presentation.currentProjectId}
                  meta={
                    project && (
                      <EventResourceStatusBadge
                        {...getPresentationProjectStatusDisplay(project.status)}
                      />
                    )
                  }
                  extraContent={
                    <span className={styles.extra}>
                      <GenericProgressBar
                        progress={total ? (submitted / total) * 100 : 0}
                        height={6}
                        color={
                          total > 0 && submitted === total
                            ? "#16a34a"
                            : "#de5151"
                        }
                        className={styles.bar}
                      />
                      <span className={styles.count}>
                        {submitted}/{total}
                      </span>
                    </span>
                  }
                >
                  {forms.length > 0 ? (
                    forms.map(({ form, rows }) => (
                      <PresentationFormProgressItem
                        key={form.id}
                        formTitle={form.title}
                        rows={rows}
                        timerMinutes={presentationTimerMinutes(presentation)}
                        onView={(item) => navigateTo(evaluationPath(item))}
                      />
                    ))
                  ) : (
                    <p className={styles.empty}>
                      Nenhuma avaliação neste projeto.
                    </p>
                  )}
                </ProjectGroupCard>
              );
            })}
          </div>
        )}

        <ListPager
          meta={meta}
          page={page}
          onPageChange={setPage}
          disabled={isPlaceholderData}
        />
      </ContentSection>
    </CustomWrapper>
  );
};

export default PresentationProjectProgressSection;
