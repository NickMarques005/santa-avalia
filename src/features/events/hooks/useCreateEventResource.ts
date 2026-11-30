import { EventResourceActionType } from "@/features/events/constants/eventResourceActionDropdown.options";
import { useEditEventCreateDiscipline } from "@/features/events/subfeatures/edit/contexts/EditEventCreateDisciplineContext";
import { useEditEventCreateForm } from "@/features/events/subfeatures/edit/contexts/EditEventCreateFormContext";
import { useEditEventCreateProject } from "@/features/events/subfeatures/edit/contexts/EditEventCreateProjectContext";
import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import { useOpenGenerateReport } from "@/features/reports/hooks/useOpenGenerateReport";
import { eventReportOrigin } from "@/features/reports/helpers/reportOrigin.helpers";

export const useCreateEventResource = () => {
  const { open: openCreateDiscipline } = useEditEventCreateDiscipline();
  const { open: openCreateForm } = useEditEventCreateForm();
  const { open: openCreateProject } = useEditEventCreateProject();
  const { currentEvent } = useCurrentEditEvent();
  const openGenerateReport = useOpenGenerateReport();

  const handleCreateEventResource = (resourceType: EventResourceActionType) => {
    switch (resourceType) {
      case "project":
        openCreateProject();
        break;
      case "discipline":
        openCreateDiscipline();
        break;
      case "form":
        openCreateForm();
        break;
      case "report": {
        const event = currentEvent?.event;
        // Evento cancelado não gera nem agenda (mesma regra de useGenerateReportAction).
        if (event && event.status !== "cancelled") openGenerateReport(eventReportOrigin(event));
        break;
      }
      default:
        return;
    }
  };

  return {
    handleCreateEventResource
  };
};
