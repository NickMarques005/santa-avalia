import React from "react";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { LuClipboardX } from "react-icons/lu";

const EmptyMyEvaluationFallback: React.FC = () => {
  return (
    <EmptyStateFallback
      icon={<LuClipboardX />}
      title="Nenhuma avaliação encontrada."
      size="small"
      variant="minimal"
    />
  );
};

export default EmptyMyEvaluationFallback;
