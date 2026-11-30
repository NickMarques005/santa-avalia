import React, { useState } from "react";
import { LuCircleHelp, LuEllipsisVertical, LuUndo2, LuUserX } from "react-icons/lu";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import { useSelfNoShow } from "@/features/evaluations/hooks/useSelfNoShow";
import { useConfirmAction } from "@/shared/hooks/confirmation/useConfirmAction";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel/ConfirmationFloatingPanel";
import { getNoShowConfirmOptions } from "@/features/evaluations/helpers/evaluationLockConfirm.helpers";
import { useManageEvaluation, type ManageEvaluationAction } from "@/features/evaluations/services/useManageEvaluation.api";
import { ReopenEvaluationPanel } from "@/features/evaluations/components/_shared/ReopenEvaluationPanel";
import DiscardEvaluationPanel from "@/features/events/subfeatures/edit/pages/EditEventResourcesPages/EditEvaluationResourcePage/components/DiscardEvaluationPanel";
import {
  getEvaluationManageActions,
  type EvaluationRowActionType,
} from "@/features/events/subfeatures/edit/pages/EditEventResourcesPages/EditEvaluationResourcePage/constants/evaluationItem.actions";
import { isEventFinished } from "@/shared/types/event/event.structure.types";
import { requestToastService } from "@/resources/toast/requestToastService";
import getRequestErrorMessage from "@/shared/utils/server/getServerResponseErrorMessage";
import stripApiErrorPrefix from "@/shared/utils/server/stripApiErrorPrefix";
import { manageSuccessMessage, UNLOCKED_MESSAGE } from "@/features/evaluations/helpers/evaluationEditBlock.helpers";
import type { EvaluationDetailBundle } from "@/features/evaluations/types/evaluation.detail.types";
import type { ActionDropdownOption } from "@/shared/types/components/dropdown.types";

const DIRECT: Partial<Record<EvaluationRowActionType, { action: ManageEvaluationAction; message: string }>> = {
  lock: { action: "lock", message: "As respostas foram bloqueadas." },
  unlock: { action: "unlock", message: UNLOCKED_MESSAGE },
  backToAvailable: { action: "unlock", message: "A avaliação voltou a ficar disponível." },
  noShow: { action: "no-show", message: "Marcada como não compareceu." },
  restore: { action: "restore", message: "A avaliação voltou para a nota consolidada." },
};

// Avaliador sem gestão (e apresentação, onde a gestão só tem isso): "Opções ▾" só com o "não compareceu" (marcar / desfazer).
// "Gerenciar ▾" da tela da avaliação — só gestão. Mesmas ações (e regras) das listas: evento em andamento → todas;
// evento terminado → só descartar/restaurar (o backend ainda aceita até os resultados serem publicados).
interface MenuTriggerProps<T extends string> {
  label: string;
  ariaLabel: string;
  actions: ActionDropdownOption<T>[];
  onSelect: (value: T) => void;
  disabled?: boolean;
  compact?: boolean;
  onHelp?: () => void;
}

const HELP = "help";

// Compacto (mobile): gatilho de 3 pontos e a Ajuda entra como primeiro item — o header não comporta os dois botões.
const MenuTrigger = <T extends string>({ label, ariaLabel, actions, onSelect, disabled, compact, onHelp }: MenuTriggerProps<T>) => {
  const items: ActionDropdownOption<T | typeof HELP>[] =
    compact && onHelp
      ? [{ label: "Ajuda: como avaliar", value: HELP, icon: LuCircleHelp, hasBottomDivider: actions.length > 0 }, ...actions]
      : actions;
  if (items.length === 0) return null;
  return (
    <ActionDropdown<T | typeof HELP>
      {...(compact
        ? { iconOnly: true, icon: LuEllipsisVertical, iconSize: 20, showChevron: false, radius: "circle" as const, buttonVariant: "glass" as const }
        : { label, buttonVariant: "outline" as const })}
      buttonScheme="neutral"
      ariaLabel={compact ? "Mais opções" : ariaLabel}
      disabled={disabled}
      actions={items}
      onSelect={(value) => (value === HELP ? onHelp?.() : onSelect(value as T))}
      dropdownMaxWidth={400}
    />
  );
};

interface EvaluationManageMenuProps {
  bundle: EvaluationDetailBundle;
  compact?: boolean;
  onHelp?: () => void;
}

const EvaluationManageMenu: React.FC<EvaluationManageMenuProps> = ({ bundle, compact = false, onHelp }) => {
  const { evaluation, event, project } = bundle;
  const { run: manageEvaluation, isPending } = useManageEvaluation();
  const [reopenOpen, setReopenOpen] = useState(false);
  const [discardOpen, setDiscardOpen] = useState(false);
  const [discardReason, setDiscardReason] = useState("");
  const selfNoShow = useSelfNoShow(bundle);
  const { confirmAndRun, confirmationProps } = useConfirmAction();

  if (!bundle.viewer.canManage || !event) {
    const selfActions = [
      ...(selfNoShow.canMark
        ? [{ label: "Marcar não compareceu", value: "noShow" as const, icon: LuUserX, variant: "danger" as const }]
        : []),
      ...(selfNoShow.canUndo
        ? [{ label: bundle.viewer.isEvaluator ? "O grupo chegou? Voltar a avaliar" : "Voltar a disponível", value: "undoNoShow" as const, icon: LuUndo2 }]
        : []),
    ];
    if (selfActions.length === 0 && !compact) return null;
    return (
      <>
        <MenuTrigger
          label="Opções"
          ariaLabel="Opções da avaliação"
          compact={compact}
          onHelp={onHelp}
          disabled={selfNoShow.isPending}
          actions={selfActions}
          onSelect={(value) => void (value === "noShow" ? selfNoShow.markNoShow() : selfNoShow.undoNoShow())}
        />
        {selfNoShow.dialogs}
      </>
    );
  }
  const evaluatorName =
    bundle.assignedEvaluators.find((e) => e.userId === evaluation.evaluatorId)?.name ??
    (evaluation.external ? `${evaluation.external.name} (externo)` : undefined);
  const all = getEvaluationManageActions(evaluation);
  const actions =
    event.status === "in_progress"
      ? all
      : isEventFinished(event.status)
        ? all.filter((a) => a.value === "discard" || a.value === "restore")
        : [];
  if (actions.length === 0 && !compact) return null;

  const run = async (action: ManageEvaluationAction, message: string, reason?: string) => {
    try {
      const response = await manageEvaluation({ action, evaluationId: evaluation.id, eventId: event.id, projectId: project.id, reason });
      requestToastService.success(manageSuccessMessage(message, [response]));
    } catch (err) {
      requestToastService.error(stripApiErrorPrefix(getRequestErrorMessage(err)) || "Não foi possível concluir a ação.");
    }
  };

  const handleSelect = (value: EvaluationRowActionType) => {
    if (value === "reopen") return setReopenOpen(true);
    if (value === "discard") {
      setDiscardReason("");
      return setDiscardOpen(true);
    }
    const direct = DIRECT[value];
    if (!direct) return;
    // Mesma confirmação das listas: encerra a avaliação e avisa o avaliador
    if (value === "noShow") return void confirmAndRun(() => run(direct.action, direct.message), getNoShowConfirmOptions(1, evaluatorName));
    void run(direct.action, direct.message);
  };

  return (
    <>
      <MenuTrigger
        label="Gerenciar"
        ariaLabel="Gerenciar avaliação"
        compact={compact}
        onHelp={onHelp}
        disabled={isPending}
        actions={actions}
        onSelect={handleSelect}
      />
      <ConfirmationFloatingPanel {...confirmationProps} />
      <ReopenEvaluationPanel
        target={reopenOpen ? { id: evaluation.id, eventId: event.id, projectId: project.id, evaluatorName } : null}
        onClose={() => setReopenOpen(false)}
      />
      <DiscardEvaluationPanel
        isOpen={discardOpen}
        evaluatorName={evaluatorName}
        reason={discardReason}
        onReasonChange={setDiscardReason}
        onClose={() => setDiscardOpen(false)}
        onConfirm={() => {
          setDiscardOpen(false);
          return run("discard", "A avaliação saiu da nota consolidada.", discardReason);
        }}
      />
    </>
  );
};

export default EvaluationManageMenu;
