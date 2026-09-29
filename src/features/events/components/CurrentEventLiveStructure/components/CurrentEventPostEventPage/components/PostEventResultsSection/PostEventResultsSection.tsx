import React from "react";
import clsx from "clsx";
import styles from "./PostEventResultsSection.module.scss";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import CircularProgressChart from "@/shared/components/display/chart/CircularProgressChart";
import { resourceStatusToneColors } from "@/shared/constants/component/resource-status-tone.config";
import {
  FaChartColumn,
  FaChampagneGlasses,
  FaTriangleExclamation,
  FaCircleExclamation,
  FaCircleXmark,
  FaInbox,
} from "react-icons/fa6";
import { LuChevronRight, LuClipboardList, LuLayers, LuCircleCheck, LuStar, LuTrophy, LuChartBar, LuSigma } from "react-icons/lu";
import type { IconType } from "react-icons";
import type { EventLiveData } from "@/features/events/types/event.live.types";

interface PostEventResultsSectionProps {
  event: EventLiveData;
}

function buildCompletionLegend(dashboard: EventLiveData["dashboard"]) {
  return [
    { label: "Concluídas", value: dashboard.completedCount, color: resourceStatusToneColors.success.dot },
    { label: "Pendentes", value: dashboard.pendingCount, color: resourceStatusToneColors.warning.dot },
    { label: "Em andamento", value: dashboard.inProgressCount, color: resourceStatusToneColors.info.dot },
    { label: "Não avaliadas", value: dashboard.notEvaluatedCount, color: resourceStatusToneColors.neutral.dot },
    { label: "No-show", value: dashboard.noShowCount, color: resourceStatusToneColors.danger.dot },
  ];
}

interface AdvancedAnalysisItem {
  icon: IconType;
  label: string;
  description: string;
}

interface EvaluationStatusBanner {
  tone: "success" | "info" | "warning" | "danger";
  icon: IconType;
  title: string;
  description: string;
}

// Leitura retrospectiva do resultado final de cobertura — a página é de
// pós-evento (o evento já acabou), então o texto nunca fala de algo "em
// andamento": só classifica o quão completa ficou a avaliação, do 100%
// até o caso de nenhuma avaliação ter sido concluída.
function buildStatusBanner(
  dashboard: EventLiveData["dashboard"],
  completionPct: number
): EvaluationStatusBanner {
  const { totalScheduledEvaluations, completedCount } = dashboard;

  if (totalScheduledEvaluations === 0) {
    return {
      tone: "info",
      icon: FaInbox,
      title: "Nenhuma avaliação foi agendada",
      description: "Esse evento não teve avaliações programadas.",
    };
  }

  if (completionPct === 100) {
    return {
      tone: "success",
      icon: FaChampagneGlasses,
      title: "Avaliação do evento concluída",
      description: `Todas as ${totalScheduledEvaluations} avaliações programadas foram concluídas.`,
    };
  }

  if (completedCount === 0) {
    return {
      tone: "danger",
      icon: FaCircleXmark,
      title: "Nenhuma avaliação foi concluída",
      description: `Nenhuma das ${totalScheduledEvaluations} avaliações programadas foi concluída.`,
    };
  }

  if (completionPct < 40) {
    return {
      tone: "danger",
      icon: FaCircleExclamation,
      title: "Poucas avaliações foram concluídas",
      description: `Apenas ${completedCount} de ${totalScheduledEvaluations} avaliações programadas foram concluídas.`,
    };
  }

  return {
    tone: "warning",
    icon: FaTriangleExclamation,
    title: "Nem todas as avaliações foram concluídas",
    description: `${completedCount} de ${totalScheduledEvaluations} avaliações programadas foram concluídas.`,
  };
}

// Apresentadas como funcionalidades prontas (não "Em breve") por pedido
// explícito do usuário — só o clique ainda não navega pra lugar nenhum,
// mesma convenção de stub já usada em handleAnalysisClick abaixo.
const ADVANCED_ANALYSES: AdvancedAnalysisItem[] = [
  { icon: LuStar, label: "Nota média do evento", description: "Média geral das avaliações concluídas." },
  { icon: LuTrophy, label: "Ranking de projetos", description: "Classificação dos projetos por desempenho." },
  { icon: LuChartBar, label: "Distribuição de notas", description: "Como as notas se distribuem entre os projetos." },
  { icon: LuSigma, label: "Desvio padrão entre avaliadores", description: "Consistência das notas entre avaliadores." },
];

const PostEventResultsSection: React.FC<PostEventResultsSectionProps> = ({ event }) => {
  const { dashboard } = event;
  const completionPct = dashboard.totalScheduledEvaluations > 0
    ? Math.round((dashboard.completedCount / dashboard.totalScheduledEvaluations) * 100)
    : 0;
  const coveragePct = event.projectCount > 0
    ? Math.round((dashboard.evaluatedProjectCount / event.projectCount) * 100)
    : 0;
  const legend = buildCompletionLegend(dashboard);
  const statusBanner = buildStatusBanner(dashboard, completionPct);
  const statusBannerTone = resourceStatusToneColors[statusBanner.tone];

  // Fase 2.1 (fora do escopo desta rodada) — mesma convenção de stub já
  // usada em PostEventReportsSection/handleGenerateReport enquanto as telas
  // de análise não existem.
  const handleAnalysisClick = (label: string) => {
    console.log(`[pós-evento] abrir análise "${label}" (eventId=${event.id}) — Fase 2.1, fora do escopo desta rodada`);
  };

  return (
    <PageSectionCard
      title="Resultados do evento"
      description="Resumo geral da avaliação e desempenho do evento."
      icon={FaChartColumn}
      hasDivider={false}
      variant="plain"
    >
      <div className={styles.grid}>
        <div className={clsx(styles.panel, styles.evaluationsCard)}>
          <div className={styles.evaluationsMain}>
            <CircularProgressChart value={completionPct} size={116} thickness={11} color="#c9273e" trackColor="#f8dde1">
              <div className={styles.completionCenter}>
                <span className={styles.completionPct}>{completionPct}%</span>
                <span className={styles.completionLabel}>concluídas</span>
              </div>
            </CircularProgressChart>

            <div className={styles.evaluationsBody}>
              <div className={styles.evaluationsHeader}>
                <span className={styles.cardTitle}>Avaliações do evento</span>
                <span className={styles.evaluationsSubtitle}>
                  {dashboard.completedCount} de {dashboard.totalScheduledEvaluations} concluídas
                </span>
              </div>

              <div className={styles.progressTrack}>
                <div className={styles.progressFill} style={{ width: `${completionPct}%` }} />
              </div>

              <div className={styles.legend}>
                {legend.map((item) => (
                  <div key={item.label} className={styles.legendRow}>
                    <span className={styles.legendDot} style={{ backgroundColor: item.color }} aria-hidden="true" />
                    <span className={styles.legendLabel}>{item.label}</span>
                    <span className={styles.legendValue}>{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className={styles.statusBanner} style={{ backgroundColor: statusBannerTone.bg }}>
            <div className={styles.statusBannerIconWrap} style={{ color: statusBannerTone.text }} aria-hidden="true">
              <statusBanner.icon size={22} />
            </div>
            <div className={styles.statusBannerBody}>
              <span className={styles.statusBannerTitle} style={{ color: statusBannerTone.text }}>
                {statusBanner.title}
              </span>
              <span className={styles.statusBannerDescription}>{statusBanner.description}</span>
            </div>
          </div>
        </div>

        <div className={clsx(styles.panel, styles.coverageCard)}>
          <span className={styles.cardTitle}>Cobertura do evento</span>

          <div className={styles.coverageRow}>
            <div className={styles.coverageIconWrap} style={{ background: "#e2e9fc", color: "#2563eb" }}>
              <LuClipboardList size={18} />
            </div>
            <div className={styles.coverageBody}>
              <span className={styles.coverageLabel}>Projetos do evento</span>
              <span className={styles.coverageValue}>{event.projectCount}</span>
              <span className={styles.coverageSub}>Projetos inscritos</span>
            </div>
          </div>

          <div className={styles.coverageRow}>
            <div className={styles.coverageIconWrap} style={{ background: "#ece3fc", color: "#7c3aed" }}>
              <LuLayers size={18} />
            </div>
            <div className={styles.coverageBody}>
              <span className={styles.coverageLabel}>Avaliadores envolvidos</span>
              <span className={styles.coverageValue}>{dashboard.evaluatorCount}</span>
              <span className={styles.coverageSub}>Membros ativos na avaliação</span>
            </div>
          </div>

          <div className={styles.coverageRow}>
            <div className={styles.coverageIconWrap} style={{ background: "#dcf5e3", color: "#16a34a" }}>
              <LuCircleCheck size={18} />
            </div>
            <div className={styles.coverageBody}>
              <span className={styles.coverageLabel}>Projetos com avaliação completa</span>
              <span className={styles.coverageValue}>
                {dashboard.evaluatedProjectCount} <small>/ {event.projectCount}</small>
              </span>
              <span className={styles.coverageSub}>{coveragePct}% do total de projetos</span>
              <div className={styles.coverageProgressTrack}>
                <div className={styles.coverageProgressFill} style={{ width: `${coveragePct}%` }} />
              </div>
            </div>
          </div>
        </div>

        <div className={clsx(styles.panel, styles.analysisCard)}>
          <span className={styles.cardTitle}>Análises avançadas</span>

          <div className={styles.analysisList}>
            {ADVANCED_ANALYSES.map((item) => (
              <button
                key={item.label}
                type="button"
                className={styles.analysisRow}
                onClick={() => handleAnalysisClick(item.label)}
              >
                <div className={styles.analysisIconWrap}>
                  <item.icon size={17} />
                </div>
                <div className={styles.analysisBody}>
                  <span className={styles.analysisLabel}>{item.label}</span>
                  <span className={styles.analysisDescription}>{item.description}</span>
                </div>
                <LuChevronRight size={15} className={styles.analysisArrow} aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </PageSectionCard>
  );
};

export default PostEventResultsSection;
