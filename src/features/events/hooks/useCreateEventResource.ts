import { EventResourceActionType } from "@/shared/constants/options/dropdown/event/eventResourceActionDropdown.options";

export const useCreateEventResource = () => {
  const handleCreateEventResource = (resourceType: EventResourceActionType) => {
    switch (resourceType) {
      case "project":
        console.log("Projetos");
        break;
      case "discipline":
        console.log("Disciplinas");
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
