import { EventResourceActionType } from "@/features/events/constants/eventResourceActionDropdown.options";
import { useEditEventCreateDiscipline } from "@/features/events/contexts/edit/EditEventCreateDisciplineContext";
import { useEditEventCreateForm } from "@/features/events/contexts/edit/EditEventCreateFormContext";
import { useEditEventCreateProject } from "@/features/events/contexts/edit/EditEventCreateProjectContext";

export const useCreateEventResource = () => {
  const { open: openCreateDiscipline } = useEditEventCreateDiscipline();
  const { open: openCreateForm } = useEditEventCreateForm();
  const { open: openCreateProject } = useEditEventCreateProject();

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
      case "report":
        console.log("Relatórios");
        break;
      default:
        return;
    }
  };

  return {
    handleCreateEventResource
  };
};
