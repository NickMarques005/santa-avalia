import React from "react";
import EmptyListFallback from "@/shared/components/fallback/EmptyListFallback";

const EmptyMyFormsFallback: React.FC = () => {
  return <EmptyListFallback iconName="LuClipboardX" message="Nenhum formulário encontrado." />;
};

export default EmptyMyFormsFallback;
