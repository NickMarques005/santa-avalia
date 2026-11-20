import React, { useEffect, useState } from "react";
import { LuPencilLine } from "react-icons/lu";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel";
import CustomCheckboxField from "@/shared/components/controls/input/CustomCheckboxField";
import { useFormRevision } from "@/features/form-builder/hooks/revision/useFormRevision";
import type { FormRevisionPausePreview } from "@/resources/api/services/forms/formRevision.api";
import styles from "./FormRevision.module.scss";

interface OpenFormRevisionPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

// Abrir uma revisão do form publicado: o builder passa a editar um rascunho; os avaliadores seguem na versão
// publicada até a publicação — ou ficam com as respostas pausadas, se a organização preferir (erro grave).
// Bloqueio manual (live) é por avaliação e só sai manualmente; a pausa cobre o form inteiro (inclusive avaliações
// criadas durante a revisão) e sai sozinha. Por isso "já bloqueadas" é informação, não substitui o checkbox.
const describePausePreview = ({ open, alreadyLocked }: FormRevisionPausePreview): string => {
  if (open === 0) return "Nenhuma avaliação aberta agora — a pausa vale para as que forem criadas durante a revisão.";
  if (alreadyLocked === 0) return `A pausa alcança ${open} avaliação(ões) aberta(s).`;
  if (alreadyLocked >= open) {
    return `As ${open} avaliação(ões) abertas já estão bloqueadas — a pausa só alcança as que forem criadas durante a revisão.`;
  }
  return `${alreadyLocked} de ${open} avaliações abertas já estão bloqueadas; a pausa alcança as outras ${open - alreadyLocked}.`;
};

const OpenFormRevisionPanel: React.FC<OpenFormRevisionPanelProps> = ({ isOpen, onClose }) => {
  const { open, loadPausePreview, isWorking, isLibraryForm } = useFormRevision();
  const [pauseResponses, setPauseResponses] = useState(false);
  const [preview, setPreview] = useState<FormRevisionPausePreview | null>(null);

  useEffect(() => {
    if (!isOpen || isLibraryForm) return;
    setPreview(null);
    let cancelled = false;
    void loadPausePreview().then((result) => !cancelled && setPreview(result));
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  const handleConfirm = async () => {
    const result = await open(pauseResponses);
    if (result) {
      setPauseResponses(false);
      onClose();
    }
  };

  return (
    <ConfirmationFloatingPanel
      isOpen={isOpen}
      onClose={onClose}
      onConfirm={handleConfirm}
      isLoading={isWorking}
      title={isLibraryForm ? "Revisar o formulário?" : "Editar o formulário durante o evento?"}
      description={
        isLibraryForm
          ? "Você vai editar um rascunho desta versão. O formulário publicado segue igual até você publicar a revisão; depois, as apresentações que o usam podem puxar a versão nova."
          : "Você vai editar um rascunho desta versão. Os avaliadores continuam respondendo a versão publicada até você publicar a revisão — aí as notas já enviadas são recalculadas."
      }
      confirmText="Abrir revisão"
      cancelText="Cancelar"
      icon={LuPencilLine}
    >
      {!isLibraryForm && (
      <div className={styles.panelOption}>
        <CustomCheckboxField
          label="Bloquear respostas enquanto edito"
          checked={pauseResponses}
          disabled={isWorking}
          onChange={setPauseResponses}
          size={20}
          color="#e81a1a"
          labelFontSize="0.88rem"
          labelFontWeight={600}
        />
        <span className={styles.panelHint}>
          Para erros que não podem esperar: as avaliações abertas deste formulário ficam pausadas (as respostas já
          dadas são mantidas) e voltam ao publicar ou descartar a revisão.
        </span>
        {preview && <span className={styles.panelInfo}>{describePausePreview(preview)}</span>}
      </div>
      )}
    </ConfirmationFloatingPanel>
  );
};

export default OpenFormRevisionPanel;
