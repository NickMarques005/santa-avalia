import React from "react";
import { LuArrowRight, LuChartColumn, LuLock, LuRadio } from "react-icons/lu";
import EventResourceStatusBadge from "@/features/events/components/EventResourceStatusBadge";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import Button from "@/shared/components/controls/toggle/button/Button";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import CircularProgressChart from "@/shared/components/display/chart/CircularProgressChart";
import images from "@/shared/utils/ui/images/images";
import { useNavigationHelper } from "@/shared/hooks/navigation/helper/useNavigationHelper";
import { useGetPresentationResults } from "@/features/presentations/services/presentation.api";
import { presentationPath } from "@/features/presentations/constants/presentationPaths";
import type { Presentation } from "@/features/presentations/types/presentation.types";
import PresentationProjectResultsList from "@/features/presentations/components/PresentationProjectResultsList";
import { formatResultGrade } from "@/features/presentations/helpers/presentationResults";
import styles from "./PresentationResultsSection.module.scss";
import { RESULTS_TOP_SIZE as TOP_SIZE } from "../../hooks/usePresentationGeneralInitialLoading";

interface PresentationResultsSectionProps {
  presentation: Presentation;
  canManage: boolean;
}

// Ranking dos projetos (nota 0–maxGrade = média das avaliações → formulário → projeto, simples ou pelos pesos). Quem
// gerencia vê parcial durante a apresentação e cada avaliação; o participante vê depois de encerrada.
// Aqui só os 6 primeiros de TODOS os projetos (o ranking e logo depois os sem nota, que também precisam aparecer
// quando ninguém tem nota); o ranking completo, o pódio e a exportação ficam na aba Resultados.
const PresentationResultsSection: React.FC<PresentationResultsSectionProps> = ({
  presentation,
  canManage,
}) => {
  const isFinished = presentation.status === "finished";
  const isLive = presentation.status === "in_progress";
  const { navigateTo } = useNavigationHelper();
  const { data, isLoading, isError } = useGetPresentationResults(presentation.id, {
    enabled: canManage || isFinished,
    live: canManage && isLive,
    page: 1,
    limit: TOP_SIZE,
    scope: "all",
  });
  const results = data?.data;
  if (!canManage && !isFinished) return null;
  if (isLoading) return <BaseLoader />;
  // Falha na busca ou resposta incompleta: aviso no lugar do card, sem quebrar a aba.
  if (isError || !results?.summary) {
    return (
      <CustomWrapper variant="outlined">
        <EmptyStateFallback
          size="small"
          title="Resultado indisponível"
          description="Não foi possível carregar o resultado agora. Tente de novo em instantes."
          illustrationSrc={images.state_images.illustrations.small_dashboard_alert}
          illustrationAlt="Ilustração de falha ao carregar o resultado"
          showCircularBackground
          centered
          role="alert"
        />
      </CustomWrapper>
    );
  }
  const projects = results.projects ?? [];

  const { average, submitted, total, gradedCount } =
    results.summary;

  return (
    <CustomWrapper variant="outlined">
      <ContentSection
        title={results.isPartial ? "Resultado parcial" : "Resultado"}
        groupIcon={LuChartColumn}
        groupIconSize={20}
        headerSmallContent={
          // O título já diz "parcial": aqui só o lembrete de que a lista se atualiza sozinha.
          isLive ? (
            <EventResourceStatusBadge
              label="Ao vivo"
              variant="info"
              icon={LuRadio}
            />
          ) : undefined
        }
      >
        <div className={styles.summary}>
          <div className={styles.average}>
            <span className={styles.averageValue}>{formatResultGrade(average)}</span>
            <span className={styles.averageLabel}>
              Média geral · escala 0 a {results.maxGrade}
              {results.passingGrade != null &&
                ` · corte ${formatResultGrade(results.passingGrade)}`}
            </span>
          </div>
          <div className={styles.ring}>
            <CircularProgressChart
              value={total ? (submitted / total) * 100 : 0}
              size={72}
              thickness={7}
              color="#de5151"
              trackColor="#fde4e8"
            >
              <span className={styles.ringValue}>
                {submitted}/{total}
              </span>
            </CircularProgressChart>
            <span className={styles.ringLabel}>avaliações enviadas</span>
          </div>
        </div>

        {projects.length === 0 ? (
          <EmptyStateFallback
            size="small"
            title="Nenhum projeto"
            description="Esta apresentação não tem projetos para mostrar no resultado."
            illustrationSrc={images.state_images.illustrations.small_dashboard_alert}
            illustrationAlt="Ilustração de resultado sem projetos"
            showCircularBackground
            centered
          />
        ) : (
          <>
            <PresentationProjectResultsList
              projects={projects}
              evaluations={results.evaluations ?? []}
              maxGrade={results.maxGrade}
              showEvaluations={canManage}
            />
            {gradedCount === 0 && (
              <span className={styles.note}>
                {results.isPartial
                  ? "Nenhum projeto com nota ainda: o ranking aparece quando chegar a primeira avaliação com nota."
                  : "Nenhum projeto recebeu nota: as avaliações foram só de coleta de respostas."}
              </span>
            )}
          </>
        )}

        {results.isPartial && (
          <span className={styles.lockNote}>
            <LuLock size={13} aria-hidden /> As notas mudam conforme as
            avaliações chegam. O resultado final é gravado ao encerrar.
          </span>
        )}

        {projects.length > 0 && (
          <Button
            variant="outline"
            rightIcon={LuArrowRight}
            onClick={() => navigateTo(presentationPath(presentation.id, "resultados"))}
            className={styles.more}
          >
            Ver mais
          </Button>
        )}
      </ContentSection>
    </CustomWrapper>
  );
};

export default PresentationResultsSection;
