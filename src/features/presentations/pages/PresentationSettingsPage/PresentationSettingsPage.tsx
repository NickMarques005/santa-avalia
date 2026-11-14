import React from "react";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { usePresentationOutlet } from "@/features/presentations/components/PresentationStructure/presentationOutlet";
import PresentationSettingsRulesSection from "./components/PresentationSettingsRulesSection";
import PresentationSettingsDeleteSection from "./components/PresentationSettingsDeleteSection";
import styles from "./PresentationSettingsPage.module.scss";

// Regras e excluir. Avatar/nome/descrição/período ficam no painel "Editar" do cabeçalho; membros e disciplinas em Recursos.
const PresentationSettingsPage: React.FC = () => {
  const { presentation, projects, canManage } = usePresentationOutlet();
  const { user } = useUser();
  const canDelete = user?.role === "administrador" || presentation.creatorId === user?.id;

  return (
    <div className={styles.page}>
      <PresentationSettingsRulesSection presentation={presentation} projects={projects} canManage={canManage} />
      {canDelete && <PresentationSettingsDeleteSection presentation={presentation} />}
    </div>
  );
};

export default PresentationSettingsPage;
