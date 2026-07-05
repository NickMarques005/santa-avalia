import React from "react";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { LuClipboardList } from "react-icons/lu";

const EmptyFormTemplateFallback: React.FC = () => {
  return (
    <EmptyStateFallback
      icon={<LuClipboardList />}
      title="Nenhum template de formulário encontrado."
      size="small"
      variant="minimal"
    />
  );
};

export default EmptyFormTemplateFallback;
