import React from "react";
import EvaluationTimerBadge from "./EvaluationTimerBadge";
import EvaluationOverdueBadge from "./EvaluationOverdueBadge";
import { useEvaluationTimer } from "@/app/contexts/local/evaluation-answering/EvaluationTimerContext";

interface EvaluationDeadlineBadgeProps {
  compact?: boolean;
}

// Sessão no prazo → timer regular; sessão encerrada com o evento ainda aberto → selo de atrasada.
const EvaluationDeadlineBadge: React.FC<EvaluationDeadlineBadgeProps> = ({ compact = false }) => {
  const { isLate } = useEvaluationTimer();

  return isLate ? <EvaluationOverdueBadge compact={compact} /> : <EvaluationTimerBadge compact={compact} />;
};

export default EvaluationDeadlineBadge;
