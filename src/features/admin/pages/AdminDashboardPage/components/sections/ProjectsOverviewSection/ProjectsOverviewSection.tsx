import React from "react";
import { LuFolderOpen, LuRadio } from "react-icons/lu";
import { useGetAdminProjectsOverview } from "@/features/admin/services/dashboard/adminDashboard.api";
import styles from "./ProjectsOverviewSection.module.scss";

/** Projetos por etapa do evento (sempre tem dado) + faixa "Agora" com os sem avaliação iniciada nos eventos ao vivo. */
const ProjectsOverviewSection: React.FC = () => {
  const { data: response } = useGetAdminProjectsOverview();
  const data = response?.data;
  if (!data) return null;

  const segments = [
    { key: "waiting", label: "Aguardando", value: data.byStage.waiting, className: styles.segWaiting },
    { key: "evaluating", label: "Em avaliação", value: data.byStage.evaluating, className: styles.segEvaluating },
    { key: "finished", label: "Terminados", value: data.byStage.finished, className: styles.segFinished },
  ];

  const live = data.live;
  const topEvent = live?.byEvent[0];
  const extraEvents = live ? live.byEvent.length - 1 : 0;

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div className={styles.iconWrapper}>
          <LuFolderOpen size={20} />
        </div>
        <div className={styles.headerText}>
          <h3 className={styles.title}>Projetos</h3>
          <p className={styles.subtitle}>Por etapa do evento</p>
        </div>
      </div>

      {live && (
        <div className={styles.liveStrip}>
          <LuRadio size={13} />
          <span className={styles.liveText}>
            <strong>Agora:</strong>{" "}
            {live.pending > 0
              ? `${live.pending} de ${live.total} sem avaliação iniciada`
              : `todos os ${live.total} projetos ao vivo já em avaliação`}
          </span>
          {topEvent && (
            <span className={styles.eventTag} title={topEvent.eventName}>
              {topEvent.eventName}
              {extraEvents > 0 && ` +${extraEvents}`}
            </span>
          )}
        </div>
      )}

      <div className={styles.mainBlock}>
        <div className={styles.mainStat}>
          <span className={styles.mainValue}>{data.total}</span>
          <span className={styles.mainLabel}>
            {data.total === 0
              ? "nenhum projeto cadastrado ainda"
              : `projetos · +${data.createdLast30Days} nos últimos 30 dias`}
          </span>
        </div>
      </div>

      {data.total > 0 && (
        <div className={styles.distribution}>
          <div className={styles.track}>
            {segments.map(
              (segment) =>
                segment.value > 0 && (
                  <div key={segment.key} className={segment.className} style={{ flexGrow: segment.value }} />
                ),
            )}
          </div>
          <div className={styles.legend}>
            {segments.map((segment) => (
              <span key={segment.key} className={styles.legendItem}>
                <i className={segment.className} />
                {segment.label} <strong>{segment.value}</strong>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Números dos eventos terminados, no mesmo formato do rodapé de Formulários. */}
      <div className={styles.insights}>
        <div className={styles.insight}>
          <span className={styles.insightValue}>{data.awarded}</span>
          <span className={styles.insightLabel}>premiados com resultado divulgado</span>
        </div>
        <div className={styles.insightDivider} />
        <div className={styles.insight}>
          <span className={styles.insightValue}>
            {data.avgEvaluationsPerProject?.toLocaleString("pt-BR") ?? "—"}
          </span>
          <span className={styles.insightLabel}>avaliações por projeto terminado</span>
        </div>
        <div className={styles.insightDivider} />
        <div className={styles.insight}>
          <span className={styles.insightValue}>{data.noShow}</span>
          <span className={styles.insightLabel}>não apresentaram</span>
        </div>
      </div>
    </div>
  );
};

export default ProjectsOverviewSection;
