import React, { useState } from "react";
import { Navigate } from "react-router-dom";
import { LuChartColumn, LuCircleCheck, LuDownload, LuFileText, LuRefreshCw, LuFolders, LuList, LuListOrdered, LuLock, LuRadio, LuSend, LuTrophy } from "react-icons/lu";
import EventResourceStatusBadge from "@/features/events/components/EventResourceStatusBadge";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import Button from "@/shared/components/controls/toggle/button/Button";
import PageSkeleton from "@/shared/components/feedback/skeleton/page/PageSkeleton";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import ListPager from "@/shared/components/navigation/pagination/ListPager";
import ResultPodiumSlot from "./components/ResultPodiumSlot";
import images from "@/shared/utils/ui/images/images";
import { formatDateBR } from "@/shared/utils/date/formatDate";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { usePresentationOutlet } from "@/features/presentations/components/PresentationStructure/presentationOutlet";
import PresentationStatCard from "@/features/presentations/components/PresentationStatCard";
import { formatResultGrade } from "@/features/presentations/helpers/presentationResults";
import ProjectRanking from "./components/ProjectRanking";
import ParticipatingProjectsSection from "./components/ParticipatingProjectsSection";
import { presentationPath } from "@/features/presentations/constants/presentationPaths";
import { downloadPresentationResultsXlsx, useGetPresentationResults } from "@/features/presentations/services/presentation.api";
import { useOpenGenerateReport } from "@/features/reports/hooks/useOpenGenerateReport";
import { presentationReportOrigin } from "@/features/reports/helpers/reportOrigin.helpers";
import styles from "./PresentationResultsPage.module.scss";

const PAGE_SIZE = 10;

// Resultado da apresentação: números, pódio, o ranking (só com nota, sem detalhe) e todos os projetos que participaram com o detalhe.
// A gestão vê parcial (ao vivo) e exporta a planilha; o participante só chega aqui depois de encerrada.
const PresentationResultsPage: React.FC = () => {
  const { presentation, canManage, canViewResults } = usePresentationOutlet();
  const isLive = presentation.status === "in_progress";
  const openGenerateReport = useOpenGenerateReport();
  const reportOrigin = presentationReportOrigin(presentation);
  const [page, setPage] = useState(1);
  const { data, isLoading, isError, isRefetching, refetch, isPlaceholderData } = useGetPresentationResults(presentation.id, {
    enabled: canViewResults,
    live: canManage && isLive,
    page,
    limit: PAGE_SIZE,
  });
  const [isExporting, setIsExporting] = useState(false);
  const { error } = useRequestToast();

  if (!canViewResults) return <Navigate to={presentationPath(presentation.id)} replace />;
  // Skeleton no formato da página (números, destaque com pódio e ranking) até o resultado chegar.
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
  const podium = results.podium ?? [];
  const projects = results.projects ?? [];
  const leader = podium.find((item) => item.rank === 1);
  const leaderTied = podium.filter((item) => item.rank === 1).length > 1;
  const percent = (value: number, of: number) => (of ? Math.round((value / of) * 100) : 0);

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
            icon={LuTrophy}
            value={leader ? formatResultGrade(leader.score) : "—"}
            label="Maior nota"
            hint={leader ? (leaderTied ? "Empate no 1º lugar" : leader.projectName) : "Nenhum projeto com nota"}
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
                      ? "As avaliações foram só de coleta de respostas: sem ranking. Os projetos estão em “Projetos que participaram”."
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
                {/* Planilha = dados agora; relatório = documento formatado, só com a apresentação encerrada (D3/D6). */}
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
          {/* Sempre presente: sem nota nenhuma, o pódio vago explica o porquê (o card não fica só com texto). */}
          <div className={styles.podiumSlot}>
            <ResultPodiumSlot
              podium={podium}
              gradedCount={gradedCount}
              ungradedCount={ungradedCount}
              isPartial={results.isPartial}
            />
          </div>
        </div>
      </CustomWrapper>

      <CustomWrapper variant="outlined">
        <ContentSection
          title="Ranking dos projetos"
          description="Classificação pela nota atribuída pelos avaliadores. Só entram os projetos com avaliação com nota."
          groupIcon={LuListOrdered}
          groupIconSize={20}
          headerSmallContent={
            gradedCount > 0 ? (
              <span className={styles.countPill}>
                <LuList size={14} aria-hidden="true" />
                {gradedCount} {gradedCount === 1 ? "projeto" : "projetos"}
              </span>
            ) : undefined
          }
        >
          {gradedCount === 0 || projects.length === 0 ? (
            <EmptyStateFallback
              size="small"
              title="Nenhum projeto no ranking"
              description={
                results.isPartial
                  ? "O ranking aparece quando chegar a primeira avaliação com nota. Os projetos estão logo abaixo."
                  : "Nenhuma avaliação desta apresentação teve nota (só coleta de respostas). Os projetos estão logo abaixo."
              }
              illustrationSrc={images.state_images.illustrations.small_dashboard_alert}
              illustrationAlt="Ilustração de resultado sem notas"
              showCircularBackground
              centered
            />
          ) : (
            <>
              <ProjectRanking projects={projects} maxGrade={results.maxGrade} busy={isPlaceholderData} />
              <ListPager meta={data?.meta} page={page} onPageChange={setPage} disabled={isPlaceholderData} />
              {ungradedCount > 0 && (
                <span className={styles.note}>
                  {ungradedCount} {ungradedCount === 1 ? "projeto ficou" : "projetos ficaram"} fora do ranking (sem
                  avaliação com nota) — veja em "Projetos que participaram".
                </span>
              )}
            </>
          )}
        </ContentSection>
      </CustomWrapper>

      <ParticipatingProjectsSection presentationId={presentation.id} canManage={canManage} live={canManage && isLive} />
    </div>
  );
};

export default PresentationResultsPage;
