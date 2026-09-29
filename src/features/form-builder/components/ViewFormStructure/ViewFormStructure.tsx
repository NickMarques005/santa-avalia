import React from "react";
import { useCurrentBuildForm } from "@/features/form-builder/contexts/CurrentBuildFormContext";
import FormPreviewStructure from "@/features/form-builder/components/FormPreviewStructure";
import FormViewerActionsDropdown from "@/features/form-builder/components/FormViewerActionsDropdown";
import styles from "./ViewFormStructure.module.scss";

// Modo de visualização pra quem não é dono de um form público/unlisted:
// nunca abre o editor (BuilderWorkspaceRoutes) — reaproveita a mesma
// renderização de conteúdo do preview real (FormPreviewStructure). Sem
// header próprio: as ações (Compartilhar/Criar formulário a partir dele/
// Criar template a partir dele) ficam num único ActionDropdown flutuante
// sobre o conteúdo (`FormViewerActionsDropdown`, mesma lógica usada pelo
// header do link de visualização por token — ver `FormViewHeader`).
const ViewFormStructure: React.FC = () => {
  const { formId } = useCurrentBuildForm();

  return (
    <div className={styles.wrapper}>
      {formId && (
        <div className={styles.floatingActions}>
          <FormViewerActionsDropdown formId={formId} />
        </div>
      )}

      <div className={styles.content}>
        <FormPreviewStructure />
      </div>
    </div>
  );
};

export default ViewFormStructure;
