import React, { useMemo } from "react";
import ExternalEvaluatorBadge from "@/features/external-evaluation/components/ExternalEvaluatorBadge";
import { HiDocumentText } from "react-icons/hi2";
import { LuCircleCheck, LuClock, LuEye, LuHourglass, LuPencil, LuPencilLine, LuPlay } from "react-icons/lu";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import Button from "@/shared/components/controls/toggle/button/Button";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";
import ProfileAvatar from "@/shared/components/primitives/avatar/ProfileAvatar";
import EventResourceStatusBadge from "@/features/events/components/EventResourceStatusBadge";
import type { ResourceBadgeVariant } from "@/features/events/types/edit/resource/resource-overview.types";
import { useNavigationHelper } from "@/shared/hooks/navigation/helper/useNavigationHelper";
import { CompleteEvaluationsPaths } from "@/features/evaluations/constants/evaluationPaths";
import { useListPresentationEvaluations } from "@/features/presentations/services/presentation.api";
import type {
  Presentation,
  PresentationEvaluationItem,
  PresentationProject,
} from "@/features/presentations/types/presentation.types";
import styles from "./PresentationEvaluationsSection.module.scss";

interface PresentationEvaluationsSectionProps {
  presentation: Presentation;
  projects: PresentationProject[];
  canManage: boolean;
}

const STATUS: Record<"pending" | "in_progress" | "completed", { label: string; variant: ResourceBadgeVariant; icon: typeof LuClock }> = {
  pending: { label: "Pendente", variant: "neutral", icon: LuClock },
  in_progress: { label: "Em andamento", variant: "warning", icon: LuPencil },
  completed: { label: "Enviada", variant: "success", icon: LuCircleCheck },
};

const statusKey = (status: PresentationEvaluationItem["status"]) =>
  status === "completed" ? "completed" : status === "in_progress" ? "in_progress" : "pending";

const evaluationPath = (item: PresentationEvaluationItem, revise = false) =>
  (item.status === "completed" && !revise ? CompleteEvaluationsPaths.EVALUATION_DETAIL : CompleteEvaluationsPaths.MAKE_EVALUATION).replace(
    ":evaluationId",
    encodeURIComponent(item.id),
  );

const WAITING = { label: "Aguardando a vez", variant: "neutral" as ResourceBadgeVariant, icon: LuHourglass };

const formatGrade = (grade: number | null) => (grade === null ? null : grade.toLocaleString("pt-BR", { maximumFractionDigits: 2 }));

// Durante (e depois de) a apresentação: o que EU tenho para avaliar e, para quem gerencia, o andamento de cada projeto.
const PresentationEvaluationsSection: React.FC<PresentationEvaluationsSectionProps> = ({ presentation, projects, canManage }) => {
  const isLive = presentation.status === "in_progress";
  const { navigateTo } = useNavigationHelper();
  const { data, isLoading } = useListPresentationEvaluations(presentation.id, { live: isLive });
  const evaluations = useMemo(() => data?.data ?? [], [data]);

  const projectById = useMemo(() => new Map(projects.map((p) => [p.id, p])), [projects]);
  const formTitle = (item: PresentationEvaluationItem) =>
    projectById.get(item.projectId)?.forms?.find((form) => form.id === item.formId)?.title ?? "Formulário";

  // "Um projeto por vez": só o da vez e os que já se apresentaram abrem (o servidor também barra).
  const isSequential = presentation.settings?.evaluation?.mode === "sequential";
  const presented = new Set(presentation.presentedProjectIds ?? []);
  const isReleased = (projectId: string) =>
    !isSequential || projectId === presentation.currentProjectId || presented.has(projectId);
  // "Revisar após enviar" (padrão ligado): a enviada reabre na tela de avaliar enquanto a apresentação está em andamento.
  const canRevise = isLive && presentation.settings?.evaluation?.allowEditAfterSubmit !== false;

  const mine = evaluations.filter((item) => item.isMine);
  const myDone = mine.filter((item) => item.status === "completed").length;

  if (isLoading) return <BaseLoader />;

  return (
    <>
      {mine.length > 0 && (
        <CustomWrapper fullHeight={false}>
          <ContentSection
            title="Minhas avaliações"
            description={`${myDone} de ${mine.length} enviada${mine.length === 1 ? "" : "s"}.`}
          >
            <ul className={styles.list}>
              {mine.map((item) => {
                const waiting = isLive && item.status !== "completed" && !isReleased(item.projectId);
                const status = waiting ? WAITING : STATUS[statusKey(item.status)];
                const project = projectById.get(item.projectId);
                const grade = formatGrade(item.finalGrade);
                return (
                  <li key={item.id} className={styles.row}>
                    <span className={styles.info}>
                      <span className={styles.title}>{project?.name ?? "Projeto"}</span>
                      <span className={styles.meta}>
                        <HiDocumentText /> {formTitle(item)}
                        {grade && <> · Nota {grade}</>}
                      </span>
                    </span>
                    <EventResourceStatusBadge label={status.label} icon={status.icon} variant={status.variant} />
                    {item.status === "completed" || !isLive ? (
                      <span className={styles.actions}>
                        <Button size="sm" variant="outline" scheme="neutral" leftIcon={LuEye} onClick={() => navigateTo(evaluationPath(item))}>
                          Ver
                        </Button>
                        {item.status === "completed" && canRevise && (
                          <Button size="sm" variant="ghost" leftIcon={LuPencilLine} onClick={() => navigateTo(evaluationPath(item, true))}>
                            Revisar
                          </Button>
                        )}
                      </span>
                    ) : waiting ? (
                      <Button size="sm" variant="outline" scheme="neutral" leftIcon={LuHourglass} disabled>
                        Aguardando
                      </Button>
                    ) : (
                      <Button size="sm" leftIcon={item.status === "in_progress" ? LuPencil : LuPlay} onClick={() => navigateTo(evaluationPath(item))}>
                        {item.status === "in_progress" ? "Continuar" : "Avaliar"}
                      </Button>
                    )}
                  </li>
                );
              })}
            </ul>
          </ContentSection>
        </CustomWrapper>
      )}

      {canManage && (
        <CustomWrapper fullHeight={false}>
          <ContentSection title="Andamento por projeto" description="Quem já enviou a avaliação de cada projeto.">
            <ul className={styles.list}>
              {projects.map((project) => {
                const rows = evaluations.filter((item) => item.projectId === project.id);
                const done = rows.filter((item) => item.status === "completed").length;
                return (
                  <li key={project.id} className={styles.progressRow}>
                    <div className={styles.progressHeader}>
                      <span className={styles.title}>{project.name}</span>
                      <span className={styles.meta}>
                        {done}/{rows.length} enviadas
                      </span>
                    </div>
                    <div className={styles.bar}>
                      <span style={{ width: rows.length ? `${(done / rows.length) * 100}%` : 0 }} />
                    </div>
                    <div className={styles.evaluators}>
                      {rows.map((item) => {
                        const status = STATUS[statusKey(item.status)];
                        const grade = formatGrade(item.finalGrade);
                        return (
                          <span key={item.id} className={styles.evaluator} title={`${item.evaluator.name} — ${formTitle(item)}: ${status.label}`}>
                            <ProfileAvatar avatarImage={item.evaluator.avatar ?? undefined} size={22} />
                            {item.evaluator.name}
                            {item.evaluator.isExternal && <ExternalEvaluatorBadge />}
                            <EventResourceStatusBadge label={grade ? `${status.label} · ${grade}` : status.label} icon={status.icon} variant={status.variant} />
                          </span>
                        );
                      })}
                    </div>
                  </li>
                );
              })}
            </ul>
          </ContentSection>
        </CustomWrapper>
      )}
    </>
  );
};

export default PresentationEvaluationsSection;
