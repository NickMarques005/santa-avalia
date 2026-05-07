import EmptyListFallback from "@/shared/components/feedback/empty-state/EmptyListFallback";
import { LuClipboardX } from "react-icons/lu";

const EmptyMyEvaluationFallback = () => {
  return (
    <EmptyListFallback
      icon={LuClipboardX}
      message="Nenhuma avaliação encontrada."
    />
  );
};

export default EmptyMyEvaluationFallback;
