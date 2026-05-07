import React from "react";
import EmptyListFallback from "@/shared/components/feedback/empty-state/EmptyListFallback";
import { LuClipboardX } from "react-icons/lu";

const EmptyProjectFormsFallback: React.FC = () => {
  return (
    <EmptyListFallback
      icon={LuClipboardX}
      message="Nenhum formulário encontrado."
    />
  );
};

export default EmptyProjectFormsFallback;
