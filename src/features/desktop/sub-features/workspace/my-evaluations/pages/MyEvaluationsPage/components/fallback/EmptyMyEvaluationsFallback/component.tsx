import EmptyListFallback from "@/shared/components/fallback/EmptyListFallback";

const EmptyMyEvaluationFallback = () => {
  return (
    <EmptyListFallback iconName="LuClipboardX" message="Nenhuma avaliação encontrada." />
  );
};

export default EmptyMyEvaluationFallback;