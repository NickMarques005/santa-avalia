import React, { useMemo } from "react";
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

  const value = useMemo(() => {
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
        lockTitle: editBlockTitle(code),
        lockCode: code ?? "BLOCKED",
      };
    }

    if (evaluation.lockedAt) {
      return { isLocked: true, lockReason: "Esta avaliação foi bloqueada pelo organizador e não pode ser editada no momento.", lockTitle: editBlockTitle("EVALUATION_LOCKED"), lockCode: "EVALUATION_LOCKED" };
    }
    if (evaluation.status === "no_show") {
      return { isLocked: true, lockReason: 'Este projeto foi marcado como "não compareceu" — a avaliação não pode ser respondida.', lockTitle: editBlockTitle("EVALUATION_NOT_EDITABLE"), lockCode: "EVALUATION_NOT_EDITABLE" };
    }
    if (evaluation.status === "completed") {
      return { isLocked: true, lockReason: "Esta avaliação já foi finalizada e não pode mais ser editada.", lockTitle: editBlockTitle("EVALUATION_NOT_EDITABLE"), lockCode: "EVALUATION_NOT_EDITABLE" };
    }
    return { isLocked: false, lockReason: null, lockTitle: null, lockCode: null };
  }, [bundle]);

  return (
    <EvaluationLockContext.Provider value={value}>
      {children}
    </EvaluationLockContext.Provider>
  );
};

EvaluationLockProvider.displayName = "EvaluationLockProvider";
