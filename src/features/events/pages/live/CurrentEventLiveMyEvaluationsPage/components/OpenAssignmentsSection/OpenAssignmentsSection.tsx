import React from "react";
import { FaRegFolderOpen } from "react-icons/fa6";
import { LuPlay, LuSquarePen } from "react-icons/lu";
import styles from "./OpenAssignmentsSection.module.scss";
import Button from "@/shared/components/controls/toggle/button/Button";
import AvatarWrap from "@/shared/components/primitives/avatar/AvatarWrap";
import EventResourceStatusBadge from "@/features/events/components/EventResourceStatusBadge";
import { getEvaluationStatusBadge } from "@/features/events/pages/edit/EditEventResourcesPages/EditEvaluationResourcePage/constants/evaluationStatusBadge.config";
import { useGetOpenAssignments } from "@/features/evaluations/services/useGetOpenAssignments.api";
import { useClaimEvaluation } from "@/features/evaluations/services/useClaimEvaluation.api";
import type { OpenAssignmentForm } from "@/features/evaluations/types/open-assignment.types";
import { useEvaluationNavigation } from "@/shared/hooks/navigation/nav-types/useEvaluationNavigation";
import { useResourceToast } from "@/shared/hooks/toast/useResourceToast";

interface OpenAssignmentsSectionProps {
  eventId: string;
}

const formatMoment = (iso: string | null): string =>
  iso ? new Date(iso).toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) : "";

// Vínculos "abertos": qualquer avaliador do evento pode criar a própria avaliação escolhendo o formulário do projeto.
// Não renderiza nada quando não há o que avaliar (sem canGrade, evento fora de andamento, sem vínculo aberto).
const OpenAssignmentsSection: React.FC<OpenAssignmentsSectionProps> = ({ eventId }) => {
  const { projects } = useGetOpenAssignments(eventId);
  const claim = useClaimEvaluation();
  const { navigateToMakeEvaluation, navigateToViewEvaluation } = useEvaluationNavigation();
  const { error } = useResourceToast();

  if (projects.length === 0) return null;

  const handleStart = (form: OpenAssignmentForm) => {
    claim.mutate(
      { eventId, formAssignmentId: form.formAssignmentId },
      {
        onSuccess: (response) => {
          const evaluationId = response.data?.evaluation.id;
          if (evaluationId) navigateToMakeEvaluation(evaluationId);
        },
        onError: (err) => error({ title: "Não foi possível iniciar a avaliação", message: err.message }),
      },
    );
  };

  const renderAction = (form: OpenAssignmentForm) => {
    if (form.state === "mine" && form.evaluationId) {
      const evaluationId = form.evaluationId;
      const finished = form.evaluationStatus === "completed" || form.evaluationStatus === "not_evaluated" || form.evaluationStatus === "no_show";
      return finished ? (
        <Button variant="outline" scheme="neutral" size="sm" onClick={() => navigateToViewEvaluation(evaluationId)}>
          Ver
        </Button>
      ) : (
        <Button variant="filled" scheme="primary" size="sm" leftIcon={LuSquarePen} onClick={() => navigateToMakeEvaluation(evaluationId)}>
          Continuar
        </Button>
      );
    }
    if (form.state === "scheduled") {
      return (
        <Button variant="outline" scheme="neutral" size="sm" disabled>
          Abre em {formatMoment(form.sessionStartsAt)}
        </Button>
      );
    }
    if (form.state === "full") {
      return (
        <Button variant="outline" scheme="neutral" size="sm" disabled>
          Vagas esgotadas
        </Button>
      );
    }
    return (
      <Button
        variant="filled"
        scheme="primary"
        size="sm"
        leftIcon={LuPlay}
        loading={claim.isPending && claim.variables?.formAssignmentId === form.formAssignmentId}
        disabled={claim.isPending}
        onClick={() => handleStart(form)}
      >
        Avaliar
      </Button>
    );
  };

  return (
    <section className={styles.section} aria-label="Disponíveis para avaliar">
      <div className={styles.header}>
        <h2 className={styles.title}>Disponíveis para avaliar</h2>
        <p className={styles.subtitle}>
          Projetos abertos a qualquer avaliador do evento — escolha o formulário e comece quando quiser.
        </p>
      </div>

      {projects.map((project) => (
        <div key={project.projectId} className={styles.project}>
          <div className={styles.projectHeader}>
            <AvatarWrap
              src={project.projectImageUrl ?? undefined}
              alt={project.projectName}
              icon={FaRegFolderOpen}
              shape="rounded"
              size={28}
              fallbackIconSize={14}
            />
            <span className={styles.projectName}>{project.projectName}</span>
          </div>

          {project.forms.map((form) => {
            const badge = form.evaluationStatus ? getEvaluationStatusBadge(form.evaluationStatus) : null;
            return (
              <div key={form.formAssignmentId} className={styles.form}>
                <div className={styles.formInfo}>
                  <span className={styles.formTitle}>{form.formTitle}</span>
                  <div className={styles.formMeta}>
                    {badge && <EventResourceStatusBadge label={badge.label} variant={badge.variant} icon={badge.icon} />}
                    {form.slotsLeft !== null && form.state !== "full" && (
                      <span>
                        {form.slotsLeft} {form.slotsLeft === 1 ? "vaga restante" : "vagas restantes"}
                      </span>
                    )}
                  </div>
                </div>
                {renderAction(form)}
              </div>
            );
          })}
        </div>
      ))}
    </section>
  );
};

export default OpenAssignmentsSection;
