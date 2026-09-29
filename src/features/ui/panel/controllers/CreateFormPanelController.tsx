import React from "react";
import CreateFormFloatingPanel from "@/features/form/components/CreateFormFloatingPanel/CreateFormFloatingPanel";

// CreateFormFloatingPanel lê o contexto global internamente (mesmo padrão de
// CreateEventFormFloatingPanel) — o controller só existe pra ficar montado
// junto com os demais em AppPanelControllerGroup.
const CreateFormPanelController: React.FC = () => {
  return <CreateFormFloatingPanel />;
};

export default CreateFormPanelController;
