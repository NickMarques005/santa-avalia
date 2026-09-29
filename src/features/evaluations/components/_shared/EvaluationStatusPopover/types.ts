import { RefObject } from "react";
import { EvaluationStatus } from "@/features/evaluations/types/evaluation.types";
import { EvaluationDetailBundle } from "@/features/evaluations/types/evaluation.detail.types";

export interface EvaluationStatusPopoverProps {
  status: EvaluationStatus;
  pageTitle: string;
  bundle: EvaluationDetailBundle;
  isOpen: boolean;
  onClose: () => void;
  triggerRef: RefObject<HTMLElement | null>;
  /** Só true dentro do fluxo de responder avaliação (EvaluationTimerProvider montado). */
  showTimer?: boolean;
}
