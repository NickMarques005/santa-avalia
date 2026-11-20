import React, { useState } from "react";
import { LuPencilLine } from "react-icons/lu";
import AlertMessage from "@/shared/components/feedback/message/AlertMessage";
import Button from "@/shared/components/controls/toggle/button/Button";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import {
  useFormRevision,
  useFormRevisionRemoteSync,
} from "@/features/form-builder/hooks/revision/useFormRevision";
import PublishFormRevisionPanel from "./PublishFormRevisionPanel";
import styles from "./FormRevision.module.scss";

// Barra do builder com uma revisão aberta: deixa claro que se edita um rascunho (os avaliadores seguem na versão
// publicada, ou pausados) e dá os dois caminhos de saída — publicar (com prévia) ou descartar.
const FormRevisionBanner: React.FC = () => {
  useFormRevisionRemoteSync();
  const { revisionState, discard, isWorking, isLibraryForm } =
    useFormRevision();
  const [isPublishOpen, setIsPublishOpen] = useState(false);
  const [isDiscardOpen, setIsDiscardOpen] = useState(false);

  if (!revisionState) return null;

  return (
    <>
      <AlertMessage
        dismissible={false}
        variant="warning"
        icon={LuPencilLine}
        compact
        className={styles.banner}
        title="Revisão em andamento"
        description={
          <div className={styles.content}>
            <span>
              Você está editando um rascunho (aberto{" "}
              {formatRelativeTimeFromNow(revisionState.startedAt).toLowerCase()}
              ).{" "}
              {isLibraryForm
                ? "A versão publicada segue igual até você publicar."
                : revisionState.pauseResponses
                  ? "As respostas deste formulário estão pausadas até você publicar ou descartar."
                  : "Os avaliadores continuam na versão publicada até você publicar."}
            </span>
            <div className={styles.actions}>
              <Button
                variant="outline"
                scheme="neutral"
                size="sm"
                disabled={isWorking}
                onClick={() => setIsDiscardOpen(true)}
              >
                Descartar
              </Button>
              <Button
                variant="filled"
                scheme="warning"
                size="sm"
                disabled={isWorking}
                onClick={() => setIsPublishOpen(true)}
              >
                Revisar e publicar
              </Button>
            </div>
          </div>
        }
      />

      <PublishFormRevisionPanel
        isOpen={isPublishOpen}
        onClose={() => setIsPublishOpen(false)}
      />

      <ConfirmationFloatingPanel
        isOpen={isDiscardOpen}
        onClose={() => setIsDiscardOpen(false)}
        onConfirm={async () => {
          const result = await discard();
          if (result) setIsDiscardOpen(false);
        }}
        isLoading={isWorking}
        title="Descartar a revisão?"
        description={
          isLibraryForm
            ? "Tudo o que foi alterado no rascunho é perdido e o formulário volta à versão publicada."
            : "Tudo o que foi alterado no rascunho é perdido e o formulário volta à versão publicada. Respostas pausadas pela revisão são liberadas."
        }
        confirmText="Descartar revisão"
        cancelText="Continuar editando"
        danger
      />
    </>
  );
};

export default FormRevisionBanner;
