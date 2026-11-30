import React from "react";
import { LuPlus } from "react-icons/lu";
import { TbCalendarPlus } from "react-icons/tb";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import FloatingPanelFooter from "@/shared/components/overlay/floating-panel/FloatingPanelFooter";
import Button from "@/shared/components/controls/toggle/button/Button";
import SelectEventsPicker from "@/features/templates/components/SelectEventsPicker";
import { useAddFormTemplateToEvents } from "@/features/templates/hooks/useAddFormTemplateToEvents";
import { FormTemplate } from "@/features/templates/types/template-form.types";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";

interface AddFormTemplateToEventsPanelBodyProps {
  template: FormTemplate;
  onClose: () => void;
}

// Corpo num componente à parte (chaveado pelo id do template no pai) pra
// resetar busca/seleção sempre que reabre — mesmo raciocínio de
// AddTemplateToEventsFloatingPanel (disciplina).
const AddFormTemplateToEventsPanelBody: React.FC<
  AddFormTemplateToEventsPanelBodyProps
> = ({ template, onClose }) => {
  const {
    events,
    search,
    setSearch,
    isLoading,
    isFetchingNextPage,
    fetchNextPage,
    hasNextPage,
    selectedIds,
    toggleSelect,
    selectedList,
    commitSelection,
    isSubmitting,
  } = useAddFormTemplateToEvents({ template, onDone: onClose });

  return (
    <>
      <FloatingPanelHeader
        title="Usar em um evento"
        subtitle={`Escolha em quais dos seus eventos criar um formulário a partir de "${template.title}".`}
        icon={TbCalendarPlus}
        onClose={onClose}
      />

      <FloatingPanelContent>
        <CustomWrapper variant={"outlined"}>
          <SelectEventsPicker
            events={events}
            search={search}
            onSearchChange={setSearch}
            selectedIds={selectedIds}
            onToggleSelect={toggleSelect}
            isLoading={isLoading}
            isFetchingNextPage={isFetchingNextPage}
            fetchNextPage={fetchNextPage}
            hasNextPage={hasNextPage}
            description="Selecione um ou mais eventos para criar um formulário a partir deste template."
          />
        </CustomWrapper>
      </FloatingPanelContent>

      <FloatingPanelFooter>
        <Button
          type="button"
          scheme="neutral"
          variant="outline"
          onClick={onClose}
          disabled={isSubmitting}
        >
          Cancelar
        </Button>
        <Button
          leftIcon={LuPlus}
          onClick={commitSelection}
          disabled={selectedList.length === 0}
          loading={isSubmitting}
        >
          Criar {selectedList.length > 0 ? `(${selectedList.length})` : ""}
        </Button>
      </FloatingPanelFooter>
    </>
  );
};

export interface AddFormTemplateToEventsFloatingPanelProps {
  template: FormTemplate | null;
  onClose: () => void;
}

const AddFormTemplateToEventsFloatingPanel: React.FC<
  AddFormTemplateToEventsFloatingPanelProps
> = ({ template, onClose }) => {
  return (
    <BaseFloatingPanel
      isOpen={!!template}
      onClose={onClose}
      maxHeight={"680px"}
      size="md"
      overflow="hidden"
    >
      {template && (
        <AddFormTemplateToEventsPanelBody
          key={template.id}
          template={template}
          onClose={onClose}
        />
      )}
    </BaseFloatingPanel>
  );
};

export default AddFormTemplateToEventsFloatingPanel;
