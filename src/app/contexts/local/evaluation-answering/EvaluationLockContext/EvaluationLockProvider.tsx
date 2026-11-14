import React, { useCallback, useEffect, useMemo, useState } from "react";
import { EvaluationLockContext } from "./EvaluationLockContext";
import { EvaluationLockProviderProps } from "./types";
import { useEvaluationData } from "../EvaluationDataContext";
import { editBlockTitle } from "@/features/evaluations/helpers/evaluationEditBlock.helpers";

const NOT_EVALUATOR_REASON = "Você está vendo a avaliação de outro avaliador — somente leitura.";

/**
 * Estado de bloqueio de edição, vindo do SERVIDOR (`bundle.edit` — a mesma decisão do autosave: evento, membro,
 * estado, bloqueio manual e janela da sessão). Quando travado, a página mostra um InfoMessage com a causa — nunca um
 * erro genérico. O socket (`evaluation:updated`) e os 409 do autosave/envio atualizam o bundle e este estado junto.
 * Sem `edit` (bundle de outra versão) cai nos campos da própria avaliação.
 */
export const EvaluationLockProvider: React.FC<EvaluationLockProviderProps> = ({ children }) => {
  const { bundle } = useEvaluationData();

  const canRevise = !!bundle?.revision?.allowed && !!bundle.viewer?.isEvaluator;
  const [isRevising, setIsRevising] = useState(false);
  // Um novo envio (submittedAt muda) ou a regra deixar de valer encerra a revisão.
  const submittedAt = bundle?.evaluation?.submittedAt;
  useEffect(() => setIsRevising(false), [submittedAt, canRevise]);
  const startRevision = useCallback(() => setIsRevising(true), []);
  const cancelRevision = useCallback(() => setIsRevising(false), []);

  const lock = useMemo(() => {
    const evaluation = bundle?.evaluation;
    if (!bundle || !evaluation) return { isLocked: false, lockReason: null, lockTitle: null, lockCode: null };

    // Gestão vendo a avaliação de outra pessoa: nunca editável aqui.
    if (bundle.viewer && !bundle.viewer.isEvaluator) {
      return { isLocked: true, lockReason: NOT_EVALUATOR_REASON, lockTitle: "Somente leitura", lockCode: "NOT_EVALUATOR" };
    }

    if (bundle.edit) {
      if (bundle.edit.allowed) return { isLocked: false, lockReason: null, lockTitle: null, lockCode: null };
      const code = bundle.edit.code;
      return {
        isLocked: true,
        lockReason: bundle.edit.message ?? "Esta avaliação não pode ser editada no momento.",
        lockTitle: editBlockTitle(code, bundle.edit.details),
        lockCode: code ?? "BLOCKED",
      };
    }

    if (evaluation.lockedAt) {
      if (evaluation.lockReason === "project_unpublished") {
        return { isLocked: true, lockReason: "Este projeto foi retirado do evento pela organização — as respostas ficam bloqueadas. Suas respostas foram mantidas.", lockTitle: editBlockTitle("EVALUATION_LOCKED", { lockReason: "project_unpublished" }), lockCode: "EVALUATION_LOCKED" };
      }
      return evaluation.lockReason === "form_revision"
        ? { isLocked: true, lockReason: "A organização está ajustando o formulário — as respostas ficam pausadas até a revisão ser publicada. Suas respostas foram mantidas.", lockTitle: editBlockTitle("EVALUATION_LOCKED", { lockReason: "form_revision" }), lockCode: "EVALUATION_LOCKED" }
        : { isLocked: true, lockReason: "As respostas desta avaliação foram bloqueadas pela organização.", lockTitle: editBlockTitle("EVALUATION_LOCKED"), lockCode: "EVALUATION_LOCKED" };
    }
    if (evaluation.status === "no_show") {
      return { isLocked: true, lockReason: 'Este projeto foi marcado como "não compareceu" — a avaliação não pode ser respondida.', lockTitle: editBlockTitle("EVALUATION_NOT_EDITABLE"), lockCode: "EVALUATION_NOT_EDITABLE" };
    }
    if (evaluation.status === "completed") {
      return { isLocked: true, lockReason: "Esta avaliação já foi finalizada e não pode mais ser editada.", lockTitle: editBlockTitle("EVALUATION_NOT_EDITABLE"), lockCode: "EVALUATION_NOT_EDITABLE" };
    }
    return { isLocked: false, lockReason: null, lockTitle: null, lockCode: null };
  }, [bundle]);

  const value = useMemo(
    () => ({
      ...(isRevising && canRevise ? { isLocked: false, lockReason: null, lockTitle: null, lockCode: null } : lock),
      canRevise,
      isRevising: isRevising && canRevise,
      startRevision,
      cancelRevision,
    }),
    [lock, isRevising, canRevise, startRevision, cancelRevision],
  );

  return (
    <EvaluationLockContext.Provider value={value}>
      {children}
    </EvaluationLockContext.Provider>
  );
};

EvaluationLockProvider.displayName = "EvaluationLockProvider";
