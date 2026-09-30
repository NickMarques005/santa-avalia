import React from "react";
import { LuLock } from "react-icons/lu";
import AlertMessage from "@/shared/components/feedback/message/AlertMessage";
import Button from "@/shared/components/controls/toggle/button/Button";
import { useCurrentBuildForm } from "@/features/form-builder/contexts/CurrentBuildFormContext";
import { useBuilderMainMenu } from "@/features/form-builder/contexts/BuilderMainMenuContext";
import styles from "./FormStructureLockedBanner.module.scss";

// Aviso do construtor quando o form está publicado/arquivado: seções, perguntas e pontuação ficam
// somente leitura (o backend recusa e o servidor Yjs descarta edições). Explica o porquê e o caminho
// para editar — despublicar (publicado) ou restaurar para rascunho (arquivado).
const FormStructureLockedBanner: React.FC = () => {
  const { currentForm } = useCurrentBuildForm();
  const { handlePublish } = useBuilderMainMenu();
  const isArchived = currentForm?.status === "archived";

  return (
    <AlertMessage
      variant="info"
      icon={LuLock}
      compact
      className={styles.banner}
      title={isArchived ? "Formulário arquivado — estrutura congelada" : "Formulário publicado — estrutura congelada"}
      description={
        <div className={styles.content}>
          <span>
            {isArchived
              ? "Seções, perguntas e pontuação não podem ser alteradas em um formulário arquivado. Restaure-o para rascunho para editar."
              : "Seções, perguntas e pontuação não podem ser alteradas enquanto o formulário está publicado, para não invalidar respostas e notas já registradas. Despublique-o para editar."}
          </span>
          {!isArchived && (
            <Button variant="outline" scheme="neutral" size="sm" onClick={handlePublish}>
              Gerenciar publicação
            </Button>
          )}
        </div>
      }
    />
  );
};

export default FormStructureLockedBanner;
