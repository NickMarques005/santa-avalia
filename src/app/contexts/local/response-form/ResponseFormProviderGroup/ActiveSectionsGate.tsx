import React, { useMemo } from "react";
import { FormSection } from "@/features/form/types/form.types";
import { useResponseFormData } from "../ResponseFormDataContext";
import {
  buildActiveSections,
  resolveFormFlow,
  toAnswersByQuestionId,
} from "@/shared/lib/form-flow/formFlow";

interface ActiveSectionsGateProps {
  sections: FormSection[];
  children: (activeSections: FormSection[]) => React.ReactNode;
}

/**
 * Lógica condicional: entrega aos providers de baixo só o que o respondente vê agora (seções percorridas e perguntas
 * visíveis), recalculado a cada resposta. Sem nenhuma regra no formulário o resultado equivale a `sections`.
 */
export const ActiveSectionsGate: React.FC<ActiveSectionsGateProps> = ({
  sections,
  children,
}) => {
  const { responses } = useResponseFormData();

  const flow = resolveFormFlow(sections, toAnswersByQuestionId(responses));
  // Identidade estável enquanto o que o respondente vê não muda (responder não deve refazer todos os providers abaixo).
  const visibilityKey = `${[...flow.reachableSectionIds].join()}|${[...flow.activeQuestionIds].join()}`;

  const activeSections = useMemo(
    () => buildActiveSections(sections, flow),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [sections, visibilityKey],
  );

  return <>{children(activeSections)}</>;
};
