import React, { useState } from "react";
import { FaUser } from "react-icons/fa";
import { LuUserCheck } from "react-icons/lu";
import Button from "@/shared/components/controls/toggle/button/Button";
import CheckboxRow from "@/shared/components/controls/toggle/checkbox/CheckboxRow";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import InfoMessage from "@/shared/components/feedback/message/InfoMessage";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import FloatingPanelFooter from "@/shared/components/overlay/floating-panel/FloatingPanelFooter";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useSetPresentationFormEvaluators } from "@/features/presentations/services/presentation.api";
import type { Presentation, PresentationProjectForm } from "@/features/presentations/types/presentation.types";
import styles from "./PresentationFormEvaluatorsFloatingPanel.module.scss";

interface PresentationFormEvaluatorsFloatingPanelProps {
  presentation: Presentation;
  projectId: string;
  projectName: string;
  /** null = fechado. */
  form: PresentationProjectForm | null;
  onClose: () => void;
}

interface BodyProps extends Omit<PresentationFormEvaluatorsFloatingPanelProps, "form"> {
  form: PresentationProjectForm;
}

// Quem avalia um formulário no projeto. Ninguém marcado = vínculo aberto: qualquer participante pode pegar.
const Body: React.FC<BodyProps> = ({ presentation, projectId, projectName, form, onClose }) => {
  const [selected, setSelected] = useState<Set<string>>(() => new Set(form.evaluatorIds ?? []));
  const setEvaluators = useSetPresentationFormEvaluators();
  const { success, error } = useRequestToast();
  const isLive = presentation.status === "in_progress";
  const participants = presentation.participants ?? [];

  const toggle = (id: string) =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const save = async (evaluatorIds: string[]) => {
    try {
      await setEvaluators.mutateAsync({ presentationId: presentation.id, projectId, formId: form.id, evaluatorIds });
      success(evaluatorIds.length ? "Avaliadores definidos." : "O formulário ficou aberto para qualquer participante.");
      onClose();
    } catch (e) {
      error(e instanceof Error && e.message ? e.message : "Não foi possível salvar os avaliadores.");
    }
  };

  return (
    <>
      <FloatingPanelHeader
        title="Quem avalia"
        icon={LuUserCheck}
        subtitle={`"${form.title}" em ${projectName}`}
        onClose={onClose}
      />
      <FloatingPanelContent>
        <div className={styles.content}>
          <InfoMessage
            dismissible={false}
            variant="default"
            compact
            title={selected.size ? "Só quem estiver marcado avalia" : "Sem ninguém marcado, o formulário fica aberto"}
            description={
              selected.size
                ? "Cada pessoa marcada ganha a própria avaliação deste formulário. O normal é uma pessoa por formulário."
                : "Qualquer participante pode pegar este formulário para avaliar; quem pegar fica com ele."
            }
          />
          {isLive && (
            <InfoMessage
              dismissible={false}
              variant="warning"
              compact
              title="Apresentação em andamento"
              description="Dá para adicionar avaliadores à vontade. Tirar alguém só funciona se a avaliação dele ainda não começou."
            />
          )}
          <CustomWrapper padding="1rem" variant="outlined" fullHeight={false}>
            <div className={styles.list}>
              {participants.map(({ user }) => (
                <CheckboxRow
                  key={user.id}
                  id={`form-evaluator-${form.id}-${user.id}`}
                  label={user.name}
                  hint={user.id === presentation.creatorId ? "Criador" : undefined}
                  checked={selected.has(user.id)}
                  onChange={() => toggle(user.id)}
                  avatarUrl={user.avatar ?? undefined}
                  avatarFallbackIcon={FaUser}
                />
              ))}
            </div>
          </CustomWrapper>
        </div>
      </FloatingPanelContent>
      <FloatingPanelFooter>
        <Button
          type="button"
          scheme="neutral"
          variant="outline"
          disabled={setEvaluators.isPending || (!selected.size && !form.evaluatorIds?.length)}
          onClick={() => void save([])}
        >
          Deixar aberto
        </Button>
        <Button onClick={() => void save([...selected])} loading={setEvaluators.isPending}>
          Salvar
        </Button>
      </FloatingPanelFooter>
    </>
  );
};

const PresentationFormEvaluatorsFloatingPanel: React.FC<PresentationFormEvaluatorsFloatingPanelProps> = ({ form, onClose, ...rest }) => (
  <BaseFloatingPanel isOpen={!!form} onClose={onClose} size="md" height="100%" overflow="hidden">
    {form && <Body key={form.id} form={form} onClose={onClose} {...rest} />}
  </BaseFloatingPanel>
);

export default PresentationFormEvaluatorsFloatingPanel;
