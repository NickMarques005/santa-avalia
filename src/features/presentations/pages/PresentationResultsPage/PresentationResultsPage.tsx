import React, { useState } from "react";
import { Navigate } from "react-router-dom";
import { LuChartColumn, LuCircleCheck, LuCircleDashed, LuDownload, LuEyeOff, LuFileText, LuRefreshCw, LuFolders, LuLock, LuMegaphone, LuRadio, LuSend } from "react-icons/lu";
import EventResourceStatusBadge from "@/features/events/components/EventResourceStatusBadge";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import Button from "@/shared/components/controls/toggle/button/Button";
import PageSkeleton from "@/shared/components/feedback/skeleton/page/PageSkeleton";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import images from "@/shared/utils/ui/images/images";
import { formatDateBR } from "@/shared/utils/date/formatDate";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { usePresentationOutlet } from "@/features/presentations/components/PresentationStructure/presentationOutlet";
import PresentationStatCard from "@/features/presentations/components/PresentationStatCard";
import { formatResultGrade } from "@/features/presentations/helpers/presentationResults";
import AwardsManageSection from "@/features/awards/components/AwardsManageSection";
import { useGetAwards, usePresentationAwardsPublication } from "@/features/awards/services/awards.api";
import ParticipatingProjectsSection from "./components/ParticipatingProjectsSection";
import { presentationPath } from "@/features/presentations/constants/presentationPaths";
import { downloadPresentationResultsXlsx, useGetPresentationResults } from "@/features/presentations/services/presentation.api";
import { useOpenGenerateReport } from "@/features/reports/hooks/useOpenGenerateReport";
import { presentationReportOrigin } from "@/features/reports/helpers/reportOrigin.helpers";
import styles from "./PresentationResultsPage.module.scss";

// Resultado da apresentação: números, a premiação (gestão monta e divulga) e todos os projetos que participaram com o detalhe.
// Não existe posição nem pódio.
// A gestão vê parcial (ao vivo) e exporta a planilha; o participante só chega aqui depois de encerrada.
const PresentationResultsPage: React.FC = () => {
  const { presentation, canManage, canViewResults } = usePresentationOutlet();
  const isLive = presentation.status === "in_progress";
  const openGenerateReport = useOpenGenerateReport();
  const reportOrigin = presentationReportOrigin(presentation);
  // Só o resumo: os projetos vêm paginados em "Projetos que participaram".
  const { data, isLoading, isError, isRefetching, refetch } = useGetPresentationResults(presentation.id, {
    enabled: canViewResults,
    live: canManage && isLive,
    page: 1,
    limit: 1,
  });
  const awardsOwner = { type: "presentation" as const, id: presentation.id };
  const { data: awards } = useGetAwards(awardsOwner, canViewResults);
  const awardsPublication = usePresentationAwardsPublication(presentation.id);
  const [isExporting, setIsExporting] = useState(false);
  const { error, success } = useRequestToast();

  if (!canViewResults) return <Navigate to={presentationPath(presentation.id)} replace />;
  // Skeleton no formato da página (números, destaque e premiação) até o resultado chegar.
  if (isLoading) {
    return (
      <div className={styles.page} aria-busy="true">
        <PageSkeleton stats={4} sections={[280]} content="list" contentItems={6} contentCardHeight="64px" />
      </div>
    );
  }
  const results = data?.data;
  // Falha na busca ou resposta incompleta (ex.: backend desatualizado): estado de erro com "Tentar de novo", sem quebrar a página.
  if (isError || !results?.summary) {
    return (
      <CustomWrapper variant="outlined">
        <EmptyStateFallback
          title="Não foi possível carregar o resultado"
          description="Houve um problema ao buscar o resultado desta apresentação. Tente de novo em instantes."
          illustrationSrc={images.state_images.illustrations.large_no_connection}
          illustrationAlt="Ilustração de falha ao carregar"
          showCircularBackground
          centered
          role="alert"
          cta={
            <Button variant="outline" leftIcon={LuRefreshCw} loading={isRefetching} onClick={() => refetch()}>
              Tentar de novo
            </Button>
          }
        />
      </CustomWrapper>
    );
  }

  const { average, submitted, total, gradedCount, ungradedCount, passedCount } = results.summary;
  const { unevaluatedCount } = results.summary;
  const awardsPublished = !!awards?.published;
  const hasWinners = !!awards?.items.some((award) => award.winners.length > 0);
  const percent = (value: number, of: number) => (of ? Math.round((value / of) * 100) : 0);

  const toggleAwardsPublication = async () => {
    try {
      await awardsPublication.mutateAsync({ publish: !awardsPublished });
      success(awardsPublished ? "A premiação voltou a ser só da gestão." : "Os participantes já veem os premiados.", awardsPublished ? "Divulgação retirada" : "Premiação divulgada");
    } catch (e) {
      error(e instanceof Error && e.message ? e.message : "Não foi possível alterar a divulgação da premiação.");
    }
  };

  // Divulgar só com a apresentação encerrada e algum prêmio com projeto (o back valida de novo).
  const awardsAction =
    canManage && presentation.status === "finished" && (awardsPublished || hasWinners) ? (
      <Button
        size="sm"
        variant={awardsPublished ? "ghost" : "filled"}
        scheme={awardsPublished ? "neutral" : "primary"}
        leftIcon={awardsPublished ? LuEyeOff : LuMegaphone}
        loading={awardsPublication.isPending}
        onClick={toggleAwardsPublication}
      >
        {awardsPublished ? "Retirar divulgação" : "Divulgar premiação"}
      </Button>
    ) : null;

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

  return (
    <div className={styles.page}>
      <div className={styles.stats}>
        <PresentationStatCard
          icon={LuChartColumn}
          value={formatResultGrade(average)}
          label="Média geral"
          hint={`Escala 0 a ${results.maxGrade}${results.passingGrade != null ? ` · corte ${formatResultGrade(results.passingGrade)}` : ""}`}
        />
        <PresentationStatCard
          icon={LuSend}
          value={`${submitted}/${total}`}
          label="Avaliações enviadas"
          hint={`${percent(submitted, total)}% do esperado`}
        />
        <PresentationStatCard
          icon={LuFolders}
          value={gradedCount}
          label="Projetos com nota"
          hint={ungradedCount ? `${ungradedCount} ainda sem nota` : "Todos os projetos têm nota"}
        />
        {passedCount != null ? (
          <PresentationStatCard
            icon={LuCircleCheck}
            value={passedCount}
            label="Aprovados"
            hint={`${percent(passedCount, gradedCount)}% dos projetos com nota`}
          />
        ) : (
          <PresentationStatCard
            icon={LuCircleDashed}
            value={unevaluatedCount}
            label="Sem avaliação"
            hint={unevaluatedCount ? "Nenhuma avaliação enviada" : "Todos os projetos foram avaliados"}
          />
        )}
      </div>

      <CustomWrapper variant="outlined" className={styles.highlight}>
        <div className={styles.split}>
          <div className={styles.text}>
            <img
              className={styles.illustration}
              src={images.event_images.illustrations.post_event_results_illustration}
              alt=""
              aria-hidden="true"
              decoding="async"
            />
            <div className={styles.titleRow}>
              <h2>{results.isPartial ? "Resultado parcial" : "Resultado final"}</h2>
              {isLive && <EventResourceStatusBadge label="Ao vivo" variant="info" icon={LuRadio} />}
            </div>
            <p>
              {results.isPartial
                ? "As notas mudam conforme as avaliações chegam. O resultado final é gravado ao encerrar a apresentação."
                : `Apresentação encerrada${results.finishedAt ? ` em ${formatDateBR(results.finishedAt)}` : ""}. ${
                    gradedCount === 0
                      ? "As avaliações foram só de coleta de respostas: sem nota. A premiação pode ser escolhida à mão."
                      : `Nota de cada projeto pela média das avaliações enviadas${results.weighted ? ", com os pesos por formulário" : ""}.`
                  }`}
            </p>
            {results.isPartial && (
              <span className={styles.lockNote}>
                <LuLock size={13} aria-hidden /> Só quem gerencia vê o resultado antes do encerramento.
              </span>
            )}
            {canManage && (
              <div className={styles.actions}>
                {/* Planilha = dados agora; relatório = documento formatado, só com a apresentação encerrada. */}
                <Button variant="outline" leftIcon={LuDownload} loading={isExporting} onClick={exportXlsx}>
                  Exportar planilha
                </Button>
                {reportOrigin.canGenerate && (
                  <Button variant="outline" leftIcon={LuFileText} onClick={() => openGenerateReport(reportOrigin, { type: "presentation" })}>
                    Gerar relatório
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>
      </CustomWrapper>

      <AwardsManageSection
        owner={awardsOwner}
        canManage={canManage}
        headerAction={awardsAction}
        lockedHint="A premiação está divulgada aos participantes. Retire a divulgação para editar."
      />

      <ParticipatingProjectsSection presentationId={presentation.id} canManage={canManage} live={canManage && isLive} />
    </div>
  );
};

export default PresentationResultsPage;
