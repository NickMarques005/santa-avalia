import React from "react";
import type { IconType } from "react-icons";
import clsx from "clsx";
import {
  LuArrowUpRight,
  LuChartColumn,
  LuChevronRight,
  LuClipboardList,
  LuFileText,
  LuLibrary,
  LuRocket,
  LuSheet,
  LuUsers,
} from "react-icons/lu";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import ProfileAvatar from "@/shared/components/primitives/avatar/ProfileAvatar";
import images from "@/shared/utils/ui/images/images";
import type { usePostEventPublication } from "@/features/events/hooks/usePostEventPublication";
import type {
  PostEventEvaluatorEngagement,
  PostEventEvaluatorProgress,
} from "@/features/events/types/event.postEvent.types";
import type { PostEventActions } from "../../hooks/usePostEventActions";
import { GLASS_AVATAR_PROPS, percentOf, type PostEventTone } from "../../helpers/postEventDisplay.helper";
import PostEventPill from "../PostEventPill";
import styles from "./PostEventManagementSection.module.scss";

interface PostEventManagementSectionProps {
  actions: PostEventActions;
  publication: ReturnType<typeof usePostEventPublication>;
  engagement: PostEventEvaluatorEngagement | null;
}

interface NextStep {
  key: string;
  illustration: string;
  title: string;
  description: string;
  // "done" = passo já cumprido (ex.: resultado divulgado): o card fica neutro e nunca é o recomendado.
  done?: boolean;
  disabledReason?: string | null;
  onClick: () => void;
}

const illustrations = images.event_images.illustrations;

// Arte vazia = só o espaço reservado (as ilustrações ainda vão ser produzidas).
const Illustration: React.FC<{ src: string; small?: boolean }> = ({ src, small }) => (
  <span className={clsx(styles.illustration, small && styles.illustrationSmall)} aria-hidden="true">
    {src && <img src={src} alt="" loading="lazy" />}
  </span>
);

const evaluatorStatus = (item: PostEventEvaluatorProgress): { label: string; tone: PostEventTone } => {
  if (item.total > 0 && item.completed >= item.total) return { label: "Ativo", tone: "danger" };
  if (item.completed > 0) return { label: "Parcial", tone: "warning" };
  return { label: "Inativo", tone: "neutral" };
};

const formatDate = (iso: string | null) => (iso ? new Date(iso).toLocaleDateString("pt-BR") : "—");

const PostEventManagementSection: React.FC<PostEventManagementSectionProps> = ({ actions, publication, engagement }) => {
  const steps: NextStep[] = [];
  if (publication.canManage) {
    steps.push(
      publication.isPublished
        ? {
            key: "publish",
            illustration: illustrations.post_event_publish_result_illustration,
            title: "Resultado divulgado",
            description: "O resultado já está público. Clique para retirar a divulgação.",
            done: true,
            onClick: publication.requestUnpublish,
          }
        : {
            key: "publish",
            illustration: illustrations.post_event_publish_result_illustration,
            title: "Divulgar resultado",
            description: "Comunique o resultado do evento para os participantes.",
            disabledReason: publication.blockedReason,
            onClick: publication.requestPublish,
          },
    );
  }
  if (actions.canGenerateReports) {
    steps.push({
      key: "report",
      illustration: illustrations.post_event_final_report_illustration,
      title: "Gerar relatório final",
      description: "Finalize e baixe o relatório completo do evento.",
      onClick: () => actions.openReport({ type: "event" }),
    });
  }
  if (actions.canArchive) {
    steps.push({
      key: "archive",
      illustration: illustrations.post_event_archive_event_illustration,
      title: "Arquivar evento",
      description: "Mova o evento para o acervo da plataforma.",
      disabledReason: actions.isArchiving ? "Arquivando…" : null,
      onClick: actions.requestArchive,
    });
  }
  const recommendedKey = steps.find((step) => !step.done && !step.disabledReason)?.key;

  if (!actions.canExport && !engagement && steps.length === 0) return null;

  const evaluators = engagement?.evaluators ?? [];
  const averageCompletion = evaluators.length
    ? Math.round(evaluators.reduce((sum, item) => sum + percentOf(item.completed, item.total), 0) / evaluators.length)
    : 0;
  const completedEvaluations = evaluators.reduce((sum, item) => sum + item.completed, 0);
  const totalEvaluations = evaluators.reduce((sum, item) => sum + item.total, 0);

  return (
    <PageSectionCard
      title="Gestão e próximos passos"
      description="Materiais de prestação de contas e ações para concluir o ciclo do evento."
      icon={LuClipboardList}
      hasDivider={false}
      variant="plain"
    >
      <div className={styles.grid}>
        {actions.canExport && (
          <div className={styles.exports} aria-label="Relatórios e exportação" role="group">
            <ExportCard
              featured
              illustration={illustrations.post_event_export_pdf_illustration}
              title="Exportar PDF"
              description="Relatório com gráficos e estatísticas do evento."
              footerIcon={LuChartColumn}
              footer="Inclui gráficos e notas por projeto"
              onClick={() => actions.openReport({ type: "event", format: "pdf" })}
            />
            <ExportCard
              illustration={illustrations.post_event_export_sheet_illustration}
              title="Exportar Excel/CSV"
              description="Dados brutos do evento em formato planilha."
              footerIcon={LuSheet}
              footer="Formato .xlsx e .csv"
              onClick={() => actions.openReport({ type: "event", format: "xlsx" })}
            />
            <div className={styles.moreExports}>
              <span className={styles.moreLabel}>Mais opções</span>
              <div className={styles.moreActions}>
                <button type="button" className={styles.moreChip} onClick={() => actions.openReport({ type: "event", format: "docx" })}>
                  <LuFileText size={14} aria-hidden="true" />
                  Word (.docx)
                </button>
                {actions.canGenerateReports && (
                  <button type="button" className={styles.moreChip} onClick={actions.openReportsLibrary}>
                    <LuLibrary size={14} aria-hidden="true" />
                    Relatórios do evento
                    <LuArrowUpRight size={13} aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {engagement && (
          <section className={clsx(styles.card, styles.engagementCard)} aria-label="Engajamento dos avaliadores">
            <header className={styles.cardHead}>
              <div className={styles.cardTitle}>
                <LuUsers size={20} className={styles.cardIcon} aria-hidden="true" />
                <h4>Engajamento dos avaliadores</h4>
              </div>
              <span className={styles.activeBadge}>
                {engagement.active} de {engagement.total} {engagement.total === 1 ? "avaliador ativo" : "avaliadores ativos"}
              </span>
            </header>

            <dl className={styles.kpis}>
              <div>
                <dt>Taxa média de conclusão</dt>
                <dd>{averageCompletion}%</dd>
              </div>
              <div>
                <dt>Avaliações concluídas</dt>
                <dd>
                  {completedEvaluations}
                  <small>/ {totalEvaluations}</small>
                </dd>
              </div>
              <div>
                <dt>Última atividade</dt>
                <dd>{formatDate(engagement.lastActivityAt)}</dd>
              </div>
            </dl>

            {/* Menor % primeiro. A lista rola dentro do espaço que sobra: não estica a linha da grade. */}
            <div className={styles.evaluatorsViewport}>
              <ul className={styles.evaluators}>
                {evaluators.map((item) => {
                  const pct = percentOf(item.completed, item.total);
                  const status = evaluatorStatus(item);
                  return (
                    <li key={item.key} className={styles.evaluator}>
                      <ProfileAvatar avatarImage={item.avatarUrl ?? undefined} size={40} {...GLASS_AVATAR_PROPS} />
                      <span className={styles.evaluatorWho}>
                        <strong title={item.name}>{item.name}</strong>
                        <span>{item.external ? "Avaliador externo" : "Avaliador"}</span>
                      </span>
                      <span className={styles.track} aria-hidden="true">
                        <span className={styles.fill} style={{ width: `${pct}%` }} />
                      </span>
                      <span className={styles.pct}>{pct}%</span>
                      <PostEventPill label={status.label} tone={status.tone} />
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>
        )}

        {steps.length > 0 && (
          <section className={clsx(styles.card, styles.stepsCard)} aria-label="Próximos passos">
            <header className={styles.cardHead}>
              <div className={styles.cardTitle}>
                <LuRocket size={20} className={styles.cardIcon} aria-hidden="true" />
                <h4>Próximos passos</h4>
              </div>
            </header>
            <ul className={styles.steps}>
              {steps.map((step) => {
                const recommended = step.key === recommendedKey;
                return (
                  <li key={step.key} title={step.disabledReason ?? undefined}>
                    <button
                      type="button"
                      className={clsx(styles.actionCard, recommended && styles.featured, step.done && styles.done)}
                      disabled={!!step.disabledReason}
                      onClick={step.onClick}
                    >
                      <Illustration src={step.illustration} small />
                      <span className={styles.actionText}>
                        {recommended && <span className={styles.recommended}>Recomendado</span>}
                        <strong>{step.title}</strong>
                        <span>{step.disabledReason ?? step.description}</span>
                      </span>
                      <LuChevronRight size={18} className={styles.chevron} aria-hidden="true" />
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        )}
      </div>
    </PageSectionCard>
  );
};

interface ExportCardProps {
  featured?: boolean;
  illustration: string;
  title: string;
  description: string;
  footerIcon: IconType;
  footer: string;
  onClick: () => void;
}

const ExportCard: React.FC<ExportCardProps> = ({ featured, illustration, title, description, footerIcon: FooterIcon, footer, onClick }) => (
  <button type="button" className={clsx(styles.exportCard, featured && styles.featured)} onClick={onClick}>
    <span className={styles.exportMain}>
      <Illustration src={illustration} />
      <span className={styles.actionText}>
        <strong>{title}</strong>
        <span>{description}</span>
      </span>
      <LuChevronRight size={18} className={styles.chevron} aria-hidden="true" />
    </span>
    <span className={styles.exportFooter}>
      <FooterIcon size={15} aria-hidden="true" />
      {footer}
    </span>
  </button>
);

export default PostEventManagementSection;
