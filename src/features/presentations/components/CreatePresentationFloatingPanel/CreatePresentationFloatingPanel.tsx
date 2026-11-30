import React, { useState } from "react";
import { LuPlus } from "react-icons/lu";
import { FaPersonChalkboard } from "react-icons/fa6";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import FloatingPanelFooter from "@/shared/components/overlay/floating-panel/FloatingPanelFooter";
import Button from "@/shared/components/controls/toggle/button/Button";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useNavigationHelper } from "@/shared/hooks/navigation/helper/useNavigationHelper";
import { useCreatePresentation } from "@/features/presentations/services/presentation.api";
import { presentationPath } from "@/features/presentations/constants/presentationPaths";
import { useKickoffPopupStore } from "@/app/stores/kickoff-popup/kickoffPopup.store";
import PresentationInfoFields from "@/features/presentations/components/PresentationInfoFields/PresentationInfoFields";
import {
  EMPTY_PRESENTATION_INFO,
  toPresentationInfoPayload,
  validatePresentationInfo,
} from "@/features/presentations/helpers/presentationInfo";

interface CreatePresentationFloatingPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

// Cria a apresentação só com o básico e leva para a página dela, onde se montam projetos, forms e membros.
const CreatePresentationFloatingPanel: React.FC<CreatePresentationFloatingPanelProps> = ({ isOpen, onClose }) => {
  const [values, setValues] = useState(EMPTY_PRESENTATION_INFO);
  const createMutation = useCreatePresentation();
  const { error } = useRequestToast();
  const showKickoff = useKickoffPopupStore((s) => s.show);
  const { navigateTo } = useNavigationHelper();

  const close = () => {
    setValues(EMPTY_PRESENTATION_INFO);
    onClose();
  };

  const submit = async () => {
    const invalid = validatePresentationInfo(values);
    if (invalid) return error(invalid);
    try {
      const response = await createMutation.mutateAsync(toPresentationInfoPayload(values));
      close();
      const created = response.data;
      if (created) {
        showKickoff({
          kind: "presentation",
          mode: "created",
          id: created.id,
          name: created.name,
          imageUrl: created.image?.url,
        });
        navigateTo(presentationPath(created.id));
      }
    } catch (e) {
      error(e instanceof Error && e.message ? e.message : "Não foi possível criar a apresentação.");
    }
  };

  return (
    <BaseFloatingPanel isOpen={isOpen} onClose={close} size="md">
      <FloatingPanelHeader
        title="Nova apresentação"
        icon={FaPersonChalkboard}
        subtitle="Comece pelo básico — projetos, formulários e membros vêm depois."
        onClose={close}
      />
      <FloatingPanelContent>
        <PresentationInfoFields values={values} onChange={setValues} />
      </FloatingPanelContent>
      <FloatingPanelFooter>
        <Button type="button" scheme="neutral" variant="outline" onClick={close}>
          Cancelar
        </Button>
        <Button leftIcon={LuPlus} onClick={submit} loading={createMutation.isPending}>
          Criar apresentação
        </Button>
      </FloatingPanelFooter>
    </BaseFloatingPanel>
  );
};

export default CreatePresentationFloatingPanel;
