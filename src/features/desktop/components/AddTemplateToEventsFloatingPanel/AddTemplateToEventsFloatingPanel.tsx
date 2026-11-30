import React from "react";
import { LuPlus } from "react-icons/lu";
import { TbCalendarPlus } from "react-icons/tb";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import FloatingPanelFooter from "@/shared/components/overlay/floating-panel/FloatingPanelFooter";
import Button from "@/shared/components/controls/toggle/button/Button";
import SelectEventsPicker from "@/features/templates/components/SelectEventsPicker";
import { useAddTemplateToEvents } from "@/features/templates/hooks/useAddTemplateToEvents";
import { TemplateDiscipline } from "@/features/templates/types/template-discipline.types";

interface AddTemplateToEventsPanelBodyProps {
  template: TemplateDiscipline;
  onClose: () => void;
}

// Corpo num componente à parte (chaveado pelo id do template no pai) pra
// resetar busca/seleção sempre que reabre — mesmo raciocínio de
// AddDisciplineTemplatesFloatingPanel.
const AddTemplateToEventsPanelBody: React.FC<AddTemplateToEventsPanelBodyProps> = ({
  template,
  onClose,
}) => {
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
  } = useAddTemplateToEvents({ template, onDone: onClose });

  return (
    <>
      <FloatingPanelHeader
        title="Adicionar à evento"
        subtitle={`Escolha em quais dos seus eventos adicionar "${template.name}".`}
        icon={TbCalendarPlus}
        onClose={onClose}
      />

      <FloatingPanelContent>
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
        />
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
          Adicionar {selectedList.length > 0 ? `(${selectedList.length})` : ""}
        </Button>
      </FloatingPanelFooter>
    </>
  );
};

export interface AddTemplateToEventsFloatingPanelProps {
  template: TemplateDiscipline | null;
  onClose: () => void;
}

const AddTemplateToEventsFloatingPanel: React.FC<
  AddTemplateToEventsFloatingPanelProps
> = ({ template, onClose }) => {
  return (
    <BaseFloatingPanel
      isOpen={!!template}
      onClose={onClose}
      height="100%"
      size="md"
      overflow="hidden"
    >
      {template && (
        <AddTemplateToEventsPanelBody
          key={template.id}
          template={template}
          onClose={onClose}
        />
      )}
    </BaseFloatingPanel>
  );
};

export default AddTemplateToEventsFloatingPanel;
