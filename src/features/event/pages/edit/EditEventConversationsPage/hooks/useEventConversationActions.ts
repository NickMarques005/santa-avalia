import { EventConversationActionType } from "@/shared/constants/options/dropdown/event/eventConversationActionDropdown.options";

export const useEventConversationActions = () => {
  const handleAddEventConversation = () => {
    // abrir modal / navegar / chamar API — implemente aqui
    console.log("Adicionar conversa — abrir modal");
  };

  const handleEventConversationAction = (action: EventConversationActionType) => {
    switch (action) {
      case "bin":
        console.log("ver lixeira");
        break;
      case "deactivate":
        console.log("desativar conversas");
        break;
      default:
        break;
    }
  };

  return {
    handleAddEventConversation,
    handleEventConversationAction
  };
};