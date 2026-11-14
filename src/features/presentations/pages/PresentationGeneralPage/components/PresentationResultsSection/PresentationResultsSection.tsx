import React, { useState } from "react";
import ExternalEvaluatorBadge from "@/features/external-evaluation/components/ExternalEvaluatorBadge";
import { LuCircleCheck, LuCircleX, LuDownload, LuTrophy } from "react-icons/lu";
import EventResourceStatusBadge from "@/features/events/components/EventResourceStatusBadge";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import Button from "@/shared/components/controls/toggle/button/Button";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";
import InfoMessage from "@/shared/components/feedback/message/InfoMessage";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import {
  downloadPresentationResultsXlsx,
  useGetPresentationResults,
} from "@/features/presentations/services/presentation.api";
import type { Presentation, PresentationResultEvaluation } from "@/features/presentations/types/presentation.types";
import styles from "./PresentationResultsSection.module.scss";

interface PresentationResultsSectionProps {
  presentation: Presentation;
  canManage: boolean;
}

const grade = (value: number | null) =>
  value === null ? "—" : value.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 2 });

// Ranking dos projetos (nota 0–maxGrade = média das avaliações → formulário → projeto, simples ou pelos pesos). Quem gerencia vê parcial
// durante a apresentação, cada avaliação e exporta a planilha; o participante vê o ranking depois de encerrada.
const PresentationResultsSection: React.FC<PresentationResultsSectionProps> = ({ presentation, canManage }) => {
  const isFinished = presentation.status === "finished";
  const { data, isLoading } = useGetPresentationResults(presentation.id, {
    enabled: canManage || isFinished,
    live: canManage && presentation.status === "in_progress",
  });
  const results = data?.data;
  const [expanded, setExpanded] = useState<string | null>(null);
  const [isExporting, setIsExporting] = useState(false);
  const { error } = useRequestToast();

  if (!canManage && !isFinished) return null;
  if (isLoading) return <BaseLoader />;
  if (!results) return null;

  const exportXlsx = async () => {
    setIsExporting(true);
    try {
      await downloadPresentationResultsXlsx(presentation.id);
    } catch (e) {
      error(e instanceof Error ? e.message : "Não foi possível exportar o resultado.");
    } finally {
      setIsExporting(false);
    }
  };

  const evaluationsOf = (projectId: string): PresentationResultEvaluation[] =>
    results.evaluations.filter((row) => row.projectId === projectId && row.status === "completed");

  return (
    <CustomWrapper fullHeight={false}>
      <ContentSection
        title={results.isPartial ? "Resultado parcial" : "Resultado"}
        description={
          `Nota de 0 a ${results.maxGrade}: média das avaliações enviadas em cada formulário e, depois, ${results.weighted ? "média ponderada pelos pesos dos formulários" : "média entre os formulários"}.` +
          (results.passingGrade != null ? ` Nota de corte: ${grade(results.passingGrade)}.` : "")
        }
        headerSmallContent={
          canManage ? (
            <Button size="sm" variant="outline" leftIcon={LuDownload} loading={isExporting} onClick={exportXlsx}>
              Exportar planilha
            </Button>
          ) : undefined
        }
      >
        {results.isPartial && (
          <InfoMessage dismissible={false}
            variant="warning"
            title="A apresentação ainda está em andamento"
            description="As notas mudam conforme as avaliações chegam. O resultado final é gravado ao encerrar."
          />
        )}

        <ol className={styles.ranking}>
          {results.projects.map((project) => {
            const isOpen = expanded === project.projectId;
            const rows = canManage ? evaluationsOf(project.projectId) : [];
            return (
              <li key={project.projectId} className={styles.item}>
                <div className={styles.row}>
                  <span className={styles.position} data-podium={project.position !== null && project.position <= 3 ? project.position : undefined}>
                    {project.position === 1 ? <LuTrophy /> : (project.position ?? "—")}
                  </span>
                  <span className={styles.info}>
                    <span className={styles.name}>{project.name}</span>
                    <span className={styles.meta}>
                      {project.forms.map((form) => `${form.title}: ${grade(form.grade)}`).join(" · ")}
                      {` · ${project.submittedCount}/${project.totalCount} enviadas`}
                    </span>
                  </span>
                  {project.passed != null && (
                    <EventResourceStatusBadge
                      label={project.passed ? "Aprovado" : "Reprovado"}
                      icon={project.passed ? LuCircleCheck : LuCircleX}
                      variant={project.passed ? "success" : "danger"}
                    />
                  )}
                  <span className={styles.grade}>{grade(project.grade)}</span>
                  {canManage && rows.length > 0 && (
                    <Button size="sm" variant="ghost" scheme="neutral" onClick={() => setExpanded(isOpen ? null : project.projectId)}>
                      {isOpen ? "Ocultar" : "Avaliações"}
                    </Button>
                  )}
                </div>
                {isOpen && (
                  <ul className={styles.evaluations}>
                    {rows.map((row) => (
                      <li key={row.id} className={styles.evaluation}>
                        <span className={styles.evaluationHead}>
                          <strong>{row.evaluatorName}</strong>
                          {row.isExternal && <ExternalEvaluatorBadge />} · {row.formTitle}
                          <span className={styles.evaluationGrade}>{grade(row.grade)}</span>
                        </span>
                        {row.generalFeedback && <span className={styles.feedback}>“{row.generalFeedback}”</span>}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ol>
      </ContentSection>
    </CustomWrapper>
  );
};

export default PresentationResultsSection;
