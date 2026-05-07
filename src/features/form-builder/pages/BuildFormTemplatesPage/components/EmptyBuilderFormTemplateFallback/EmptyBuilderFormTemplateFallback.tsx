import React from "react";
import EmptyListFallback from "@/shared/components/feedback/empty-state/EmptyListFallback";
import { LuClipboardList } from "react-icons/lu";

const EmptyBuilderFormTemplateFallback: React.FC = () => {
  return (
    <EmptyListFallback
      icon={LuClipboardList}
      message="Nenhum template de formulário encontrado."
    />
  );
};

export default EmptyBuilderFormTemplateFallback;
