import React from "react";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { LuClipboardX } from "react-icons/lu";

const EmptyProjectFormsFallback: React.FC = () => {
  return (
    <EmptyStateFallback
      icon={<LuClipboardX />}
      title="Nenhum formulário encontrado."
      size="small"
      variant="minimal"
    />
  );
};

export default EmptyProjectFormsFallback;
