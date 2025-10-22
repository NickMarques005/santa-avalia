import React from "react";
import EmptyListFallback from "@/shared/components/fallback/EmptyListFallback";

const EmptyFormTemplateFallback: React.FC = () => {
  return <EmptyListFallback iconName="LuClipboardList" message="Nenhum template de formulário encontrado." />;
};

export default EmptyFormTemplateFallback;
