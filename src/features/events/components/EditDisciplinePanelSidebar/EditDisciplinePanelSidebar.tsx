import React, { useEffect } from "react";
import { TbEdit } from "react-icons/tb";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import RetractableSidebar from "@/shared/components/overlay/sidebar/RetractableSidebar";
import Button from "@/shared/components/controls/toggle/button/Button";
import EditDisciplinePanelContent from "@/features/disciplines/components/EditDisciplinePanelContent";
import {
  disciplineDraftSchema,
  DisciplineDraft,
} from "@/features/disciplines/constants/disciplineDraftSchema";
import { EditDisciplinePanelSidebarProps } from "./types";

// Form próprio e local, separado do form em lote do caller — só reflete no
// rascunho mestre (useDisciplineDraftsBehavior) quando "Concluído" é
// clicado (onCommit). Fechar de qualquer outra forma (X, backdrop, ESC)
// descarta as edições feitas aqui.
const EditDisciplinePanelSidebar: React.FC<EditDisciplinePanelSidebarProps> = ({
  open,
  onClose,
  draft,
  onCommit,
}) => {
  const methods = useForm<DisciplineDraft>({
    resolver: zodResolver(disciplineDraftSchema),
    mode: "onChange",
  });

  // Reseta o form local só quando um rascunho DIFERENTE é aberto — não a
  // cada re-render do pai (que aconteceria a cada keystroke se dependesse
  // do próprio `draft`).
  useEffect(() => {
    if (draft) methods.reset(draft);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [draft?.id]);

  const commitAndClose = (values: DisciplineDraft) => {
    if (draft) onCommit(draft.id, values);
    onClose();
  };

  return (
    <RetractableSidebar
      open={open}
      onClose={onClose}
      contained
      size="sm"
      title="Configurar disciplina"
      subtitle="Atualize os dados dessa disciplina."
      icon={TbEdit}
      footer={
        <Button
          type="button"
          scheme={"primary"}
          variant={"glass"}
          onClick={methods.handleSubmit(commitAndClose)}
          size={"sm"}
        >
          Concluído
        </Button>
      }
    >
      {draft && (
        // FormProvider puro (sem <form>) — este sidebar vive aninhado dentro
        // do form em lote do painel de templates (DOM-wise, via
        // FloatingPanelWrapper's `overlay`), e nunca depende de submit
        // nativo (o botão "Concluído" chama handleSubmit no onClick).
        <FormProvider {...methods}>
          <EditDisciplinePanelContent key={draft.id} discipline={draft} />
        </FormProvider>
      )}
    </RetractableSidebar>
  );
};

export default EditDisciplinePanelSidebar;
