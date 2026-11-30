import React from "react";
import { TbFileDescription } from "react-icons/tb";
import { LuChartColumn, LuDoorOpen, LuEye, LuFileText, LuLock } from "react-icons/lu";
import { useNavigate } from "react-router-dom";
import styles from "./OpenAssignmentEvaluationListItem.module.scss";
import Button from "@/shared/components/controls/toggle/button/Button";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import AlertMessage from "@/shared/components/feedback/message/AlertMessage";
import EvaluationStatusPill from "@/features/evaluations/components/_shared/EvaluationStatusPill";
import EvaluationStopwatchChip from "@/features/evaluations/components/_shared/EvaluationStopwatch/EvaluationStopwatchChip";
import images from "@/shared/utils/ui/images/images";
import type { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import { useCurrentEventLive } from "@/features/events/subfeatures/live/contexts/CurrentLiveEventContext";
import { buildFormDetailPath } from "@/shared/constants/paths/app/event/currentEventResourcePaths";
import { useClaimEvaluation } from "@/features/evaluations/services/useClaimEvaluation.api";
import { useReleaseClaim } from "@/features/evaluations/services/useReleaseClaim.api";
import { useEvaluationRowActions } from "@/features/evaluations/hooks/useEvaluationRowActions";
import { lockReasonTitle } from "@/features/evaluations/helpers/evaluationEditBlock.helpers";
import type { OpenAssignmentForm, OpenAssignmentProject } from "@/features/evaluations/types/open-assignment.types";
import {
  getEvaluationManageActions,
  type EvaluationRowActionType,
} from "@/features/events/subfeatures/edit/pages/EditEventResourcesPages/EditEvaluationResourcePage/constants/evaluationItem.actions";
import {
  OPEN_STATUSES,
  VIEWABLE_STATUSES,
  getSelfNoShowAction,
  lockWarningDescription,
} from "@/features/events/subfeatures/live/pages/CurrentEventLiveEvaluationsPage/components/SessionEvaluationsCard/components/EvaluationListItem/EvaluationListItem.helpers";
import { useEvaluationNavigation } from "@/shared/hooks/navigation/nav-types/useEvaluationNavigation";
import { useResourceToast } from "@/shared/hooks/toast/useResourceToast";
import { useBreakpointDown } from "@/shared/hooks/ui/useBreakpointDown";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";

interface OpenAssignmentEvaluationListItemProps {
  eventId: string;
  project: OpenAssignmentProject;
}

type OpenAssignmentAction = EvaluationRowActionType | "release";

const formatMoment = (iso: string | null): string =>
  iso ? new Date(iso).toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) : "";

// Dá para desistir só antes de responder (o backend recusa depois: há respostas/anexos registrados).
const RELEASABLE = ["scheduled", "available", "overdue"];

// Um projeto de vínculo aberto: cabeçalho do projeto (secundário) + uma linha por formulário, no visual e com as mesmas
// regras de ação da aba Avaliações do live (EvaluationMainRow/EvaluatorRow) — aqui sempre sobre a MINHA avaliação.
const OpenAssignmentEvaluationListItem: React.FC<OpenAssignmentEvaluationListItemProps> = ({ eventId, project }) => {
  const claim = useClaimEvaluation();
  const release = useReleaseClaim();
  const { navigateToMakeEvaluation } = useEvaluationNavigation();
  const { error, success } = useResourceToast();
  const navigate = useNavigate();
  const { event } = useCurrentEventLive();
  const canManage = event?.permissions.canManageEvaluations === true;
  // Atalho pro formulário em Recursos — mesma regra do live (quem gerencia recursos ou avaliações).
  const canOpenForm = canManage || event?.permissions.canManageResources === true;
  const timerMinutes = event?.settings?.evaluation?.evaluationTimerMinutes ?? null;
  const { handleAction, isManaging, dialogs, confirmAndRun } = useEvaluationRowActions({ canManage, fallbackEventId: eventId });
  const isMobileLargeDown = useBreakpointDown("mobileLarge");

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

  const handleRelease = (form: OpenAssignmentForm) =>
    confirmAndRun(
      () =>
        release
          .mutateAsync({ eventId, formAssignmentId: form.formAssignmentId })
          .then(() => success({ title: "Você desistiu da vaga", message: "A vaga ficou livre para outro avaliador." }))
          .catch((err) => error({ title: "Não foi possível desistir da vaga", message: err.message })),
      {
        title: "Desistir da vaga?",
        description: `Sua avaliação de "${form.formTitle}" para ${project.projectName} será apagada e a vaga fica livre para outro avaliador. Você pode voltar a pegá-la enquanto houver vaga.`,
        confirmText: "Desistir da vaga",
        icon: LuDoorOpen,
        danger: true,
        keepOpenWhileRunning: true,
      },
    );

  // Botão principal — mesma regra da linha do vínculo no live: Avaliar/Continuar enquanto aberta (desativado se
  // bloqueada); enviada/encerrada não tem botão ("Ver respostas" fica no menu). Sem avaliação: Avaliar cria (claim).
  const renderPrimary = (form: OpenAssignmentForm) => {
    const status = form.evaluationStatus;
    if (form.state === "mine" && form.evaluationId) {
      if (!status || !OPEN_STATUSES.includes(status)) return null;
      const evaluationId = form.evaluationId;
      return (
        <Button
          variant="filled"
          scheme="white"
          size="md"
          disabled={!!form.lockedAt || status === "scheduled"}
          onClick={() => navigateToMakeEvaluation(evaluationId)}
        >
          {status === "in_progress" ? "Continuar" : "Avaliar"}
        </Button>
      );
    }
    if (form.state === "scheduled" || form.state === "full") {
      return (
        <Button variant="outline" scheme="neutral" size="md" disabled>
          {form.state === "full" ? "Vagas esgotadas" : `Abre em ${formatMoment(form.sessionStartsAt)}`}
        </Button>
      );
    }
    return (
      <Button
        variant="filled"
        scheme="white"
        size="md"
        loading={claim.isPending && claim.variables?.formAssignmentId === form.formAssignmentId}
        disabled={claim.isPending}
        onClick={() => handleStart(form)}
      >
        Avaliar
      </Button>
    );
  };

  // Menu — as opções do live para uma avaliação (ver respostas; gestão para quem gerencia) + desistir da vaga.
  const actionsOf = (form: OpenAssignmentForm): ActionDropdownOption<OpenAssignmentAction>[] => {
    const status = form.evaluationStatus;
    const mine = form.state === "mine" && !!form.evaluationId && !!status;
    return [
      ...(mine && VIEWABLE_STATUSES.includes(status!) ? [{ label: "Ver respostas", value: "view" as const, icon: LuEye }] : []),
      ...(mine && canManage ? [{ label: "Ver resultados", value: "results" as const, icon: LuChartColumn }] : []),
      ...(canOpenForm ? [{ label: "Ver formulário", value: "form" as const, icon: LuFileText }] : []),
      ...(mine && canManage
        ? getEvaluationManageActions(
            { status: status!, lockedAt: form.lockedAt, lockReason: form.lockReason, discarded: form.discarded },
            { consolidation: false },
          )
        : []),
      ...(mine && !canManage ? getSelfNoShowAction({ status: status!, lockedAt: form.lockedAt }) : []),
      ...(mine && RELEASABLE.includes(status!)
        ? [{ label: "Desistir da vaga", value: "release" as const, icon: LuDoorOpen, variant: "danger" as const }]
        : []),
    ];
  };

  const onSelect = (form: OpenAssignmentForm, action: OpenAssignmentAction) => {
    if (action === "form") return navigate(buildFormDetailPath(eventId, form.formId));
    if (action === "release") return void handleRelease(form);
    if (!form.evaluationId) return;
    handleAction(action, [{ id: form.evaluationId, projectId: project.projectId, lockedAt: form.lockedAt, eventId }]);
  };

  return (
    <div className={styles.card}>
      <div className={styles.projectHeader}>
        <span className={styles.thumb}>
          {project.projectImageUrl ? (
            <img src={project.projectImageUrl} alt="" className={styles.thumbImage} />
          ) : (
            <span
              className={styles.thumbFallback}
              style={
                {
                  "--fallback-image": `url(${images.event_images.illustrations.event_project_folder_illustration})`,
                } as React.CSSProperties
              }
              aria-hidden="true"
            />
          )}
        </span>
        <h3 className={styles.projectName}>{project.projectName}</h3>
      </div>

      {project.forms.map((form) => {
        const actions = actionsOf(form);
        const isLocked = !!form.lockedAt && !!form.evaluationStatus && OPEN_STATUSES.includes(form.evaluationStatus);
        return (
          <div key={form.formAssignmentId} className={styles.form}>
            <span className={styles.formIcon} aria-hidden="true">
              <TbFileDescription size={24} />
            </span>
            <div className={styles.formInfo}>
              <h4 className={styles.formTitle}>{form.formTitle}</h4>
              <div className={styles.formMeta}>
                {form.evaluationStatus && (
                  <EvaluationStatusPill
                    status={form.evaluationStatus}
                    startedLate={form.startedLate}
                    dueAt={form.sessionEndsAt}
                  />
                )}
                <EvaluationStopwatchChip
                  timer={form.timer}
                  durationMinutes={timerMinutes}
                  finished={!form.evaluationStatus || !OPEN_STATUSES.includes(form.evaluationStatus)}
                />
                {form.slotsLeft !== null && form.state !== "full" && (
                  <span>
                    {form.slotsLeft} {form.slotsLeft === 1 ? "vaga restante" : "vagas restantes"}
                  </span>
                )}
                {form.evaluatedBy?.count > 0 && (
                  <>
                    <span className={styles.metaSeparator} aria-hidden="true">·</span>
                    <AvatarGroup
                      members={form.evaluatedBy.members.map((m) => ({ id: m.id, name: m.name, avatar: m.avatarUrl ?? undefined }))}
                      count={form.evaluatedBy.count}
                      maxVisible={isMobileLargeDown ? 3 : 5}
                      scheme="light"
                      size={22}
                      singleMemberLabel="já avaliou"
                      multipleMembersLabel="já avaliaram"
                      labelClassName={styles.evaluatedByLabel}
                    />
                  </>
                )}
              </div>
            </div>
            <div className={styles.actions}>
              {renderPrimary(form)}
              {actions.length > 0 && (
                <ActionDropdown
                  iconOnly
                  buttonVariant="ghost"
                  buttonScheme="neutral"
                  showChevron={false}
                  ariaLabel={`Ações de ${form.formTitle}`}
                  disabled={isManaging || release.isPending}
                  actions={actions}
                  onSelect={(action) => onSelect(form, action)}
                  dropdownMaxWidth={400}
                />
              )}
            </div>
            {isLocked && (
              <AlertMessage dismissible={false}
                variant="warning"
                compact
                icon={LuLock}
                iconSize={14}
                className={styles.lockWarning}
                title={lockReasonTitle(form.lockReason)}
                description={lockWarningDescription(form.lockReason, false)}
              />
            )}
          </div>
        );
      })}
      {dialogs}
    </div>
  );
};

export default OpenAssignmentEvaluationListItem;
