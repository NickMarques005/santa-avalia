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
import AwardCard from "@/features/awards/components/AwardCard";
import { useGetAwards } from "@/features/awards/services/awards.api";
import { formatResultGrade } from "@/features/presentations/helpers/presentationResults";
import styles from "./PresentationResultsSection.module.scss";

const AWARDS_PREVIEW = 3;

interface PresentationResultsSectionProps {
  presentation: Presentation;
  canManage: boolean;
}

// Resumo do resultado (média e envios) + a premiação. Quem gerencia vê parcial durante a apresentação; o participante
// vê depois de encerrada (e a premiação só depois de divulgada). Lista de projetos, exportação e edição dos prêmios
// ficam na aba Resultados. Não existe posição nem pódio.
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
    limit: 1,
  });
  const { data: awards } = useGetAwards({ type: "presentation", id: presentation.id }, canManage || isFinished);
  const visibleAwards = (awards?.items ?? []).filter((award) => award.winners.length > 0).slice(0, AWARDS_PREVIEW);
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

        {visibleAwards.length > 0 ? (
          <div className={styles.awards}>
            {visibleAwards.map((award) => (
              <AwardCard key={award.id} award={award} maxScore={canManage ? awards?.maxScore : undefined} />
            ))}
          </div>
        ) : (
          <span className={styles.note}>
            {gradedCount === 0 && !results.isPartial
              ? "Nenhum projeto recebeu nota: as avaliações foram só de coleta de respostas."
              : canManage
                ? "Nenhuma premiação com projeto ainda — crie os prêmios na aba Resultados."
                : "Nenhuma premiação divulgada."}
          </span>
        )}

        {results.isPartial && (
          <span className={styles.lockNote}>
            <LuLock size={13} aria-hidden /> As notas mudam conforme as
            avaliações chegam. O resultado final é gravado ao encerrar.
          </span>
        )}

        <Button
          variant="outline"
          rightIcon={LuArrowRight}
          onClick={() => navigateTo(presentationPath(presentation.id, "resultados"))}
          className={styles.more}
        >
          Ver mais
        </Button>
      </ContentSection>
    </CustomWrapper>
  );
};

export default PresentationResultsSection;
