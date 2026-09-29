import { RefObject } from "react";
import { EvaluationDetailBundle } from "@/features/evaluations/types/evaluation.detail.types";

export interface EvaluationInfoPopoverProps {
  bundle: EvaluationDetailBundle;
  isOpen: boolean;
  onClose: () => void;
  triggerRef: RefObject<HTMLElement | null>;
}
