import React, { lazy } from "react";
import { useCreateFormPanel } from "@/app/contexts/global/app/form/CreateFormPanelContext";
import MountWhenOpened from "@/shared/components/utility/lazy/MountWhenOpened";

const CreateFormFloatingPanel = lazy(
  () => import("@/features/form/components/CreateFormFloatingPanel/CreateFormFloatingPanel"),
);

// CreateFormFloatingPanel lê o contexto global internamente; aqui o estado só decide quando baixar o painel.
const CreateFormPanelController: React.FC = () => {
  const { isOpen } = useCreateFormPanel();

  return (
    <MountWhenOpened isOpen={isOpen}>
      <CreateFormFloatingPanel />
    </MountWhenOpened>
  );
};

export default CreateFormPanelController;
