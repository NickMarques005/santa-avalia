import React, { useState } from "react";
import { LuLock } from "react-icons/lu";
import AlertMessage from "@/shared/components/feedback/message/AlertMessage";
import Button from "@/shared/components/controls/toggle/button/Button";
import { useCurrentBuildForm } from "@/features/form-builder/contexts/CurrentBuildFormContext";
import { useBuilderMainMenu } from "@/features/form-builder/contexts/BuilderMainMenuContext";
import styles from "./FormStructureLockedBanner.module.scss";
import { OpenFormRevisionPanel } from "@/features/form-builder/pages/BuildFormMainPage/components/FormRevision";
import { useFormRevisionRemoteSync } from "@/features/form-builder/hooks/revision/useFormRevision";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { isFormEditorRole } from "@/shared/utils/permissions/formEditorRole";
import { useNavigate } from "react-router-dom";
import { CompleteSettingsPaths } from "@/shared/constants/paths/app/settings/settingsPaths";

// Aviso do construtor quando o form está publicado/arquivado: seções, perguntas e pontuação ficam
// somente leitura (o backend recusa e o servidor Yjs descarta edições). Explica o porquê e o caminho
// para editar — revisão (publicado), despublicar ou restaurar para rascunho (arquivado).
const FormStructureLockedBanner: React.FC = () => {
  const { currentForm } = useCurrentBuildForm();
  const { handlePublish } = useBuilderMainMenu();
  const isArchived = currentForm?.status === "archived";
  const isLibraryForm = currentForm?.type === "single";
  // Publicado (evento ou biblioteca): corrige-se por uma REVISÃO (rascunho paralelo) sem despublicar.
  const canRevise = (currentForm?.type === "event" || isLibraryForm) && currentForm?.status === "published";
  const [isRevisionOpen, setIsRevisionOpen] = useState(false);
  const canEditStructure = useFormBuilderStore((state) => state.ui.canEditStructure);
  const { user } = useUser();
  const isReadOnlyRole = !isFormEditorRole(user?.role);
  const navigate = useNavigate();
  useFormRevisionRemoteSync();

  // Cópia usada numa apresentação: nunca é editada aqui — a apresentação puxa a versão nova do original.
  if (currentForm?.type === "presentation") {
    return (
      <AlertMessage dismissible={false}
        variant="info"
        icon={LuLock}
        compact
        className={styles.banner}
        title="Cópia da apresentação — somente leitura"
        description="Este formulário é a cópia usada numa apresentação. Para mudar algo, edite o original na sua biblioteca e use Atualizar nos Recursos da apresentação (enquanto ela estiver em rascunho)."
      />
    );
  }

  // Avaliador: só leitura pelo cargo, em qualquer evento (o back também nega a edição a ele)
  if (isReadOnlyRole) {
    return (
      <AlertMessage dismissible={false}
        variant="info"
        icon={LuLock}
        compact
        className={styles.banner}
        title="Somente leitura"
        description={
          <div className={styles.content}>
            <span>
              Como Avaliador, você pode consultar este formulário, mas não editá-lo: editar formulários é função de
              Gerente ou acima. Se precisar, peça a mudança de cargo.
            </span>
            <div className={styles.actions}>
              <Button
                variant="filled"
                scheme="primary"
                size="sm"
                className={styles.infoButton}
                onClick={() => navigate(CompleteSettingsPaths.ACCOUNT_MANAGEMENT)}
              >
                Pedir mudança de cargo
              </Button>
            </div>
          </div>
        }
      />
    );
  }

  if (!canEditStructure) {
    return (
      <AlertMessage dismissible={false}
        variant="info"
        icon={LuLock}
        compact
        className={styles.banner}
        title="Somente leitura"
        description="Você pode acompanhar este formulário, mas não editá-lo: falta a permissão de gerenciar recursos neste evento. Peça a um organizador."
      />
    );
  }

  return (
    <>
    <AlertMessage dismissible={false}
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
              : canRevise && isLibraryForm
                ? "Seções, perguntas e pontuação ficam congeladas enquanto o formulário está publicado. Para corrigir algo, abra uma revisão: você edita um rascunho e o publicado segue igual até você publicar. As apresentações que usam este formulário passam a oferecer a versão nova em Atualizar."
                : canRevise
                  ? "Seções, perguntas e pontuação ficam congeladas enquanto o formulário está publicado. Para corrigir algo com o evento em andamento, abra uma revisão: você edita um rascunho e, ao publicar, as notas já enviadas são recalculadas."
                  : "Seções, perguntas e pontuação não podem ser alteradas enquanto o formulário está publicado, para não invalidar respostas e notas já registradas. Despublique-o para editar."}
          </span>
          {!isArchived && (
            <div className={styles.actions}>
              {canRevise && (
                <Button variant="filled" scheme="primary" size="sm" className={styles.infoButton} onClick={() => setIsRevisionOpen(true)}>
                  {isLibraryForm ? "Revisar formulário" : "Editar durante o evento"}
                </Button>
              )}
              <Button variant="outline" scheme="neutral" size="sm" onClick={handlePublish}>
                Gerenciar publicação
              </Button>
            </div>
          )}
        </div>
      }
    />
    {canRevise && <OpenFormRevisionPanel isOpen={isRevisionOpen} onClose={() => setIsRevisionOpen(false)} />}
    </>
  );
};

export default FormStructureLockedBanner;
