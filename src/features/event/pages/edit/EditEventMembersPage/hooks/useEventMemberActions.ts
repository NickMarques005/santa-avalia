export const useEventMemberActions = () => {
  const handleAddOrganizer = () => {
    // abrir modal / navegar / chamar API — implemente aqui
    console.log("Adicionar organizador — abrir modal");
  };

  const handleOrganizerAction = (action: string) => {
    switch (action) {
      case "invite":
        console.log("convidar organizadores");
        break;
      case "remove":
        console.log("remover organizadores");
        break;
      case "export":
        console.log("exportar lista");
        break;
      default:
        break;
    }
  };

  const handleAddMember = () => {
    console.log("Adicionar membro — abrir modal");
  };

  const handleMemberAction = (action: string) => {
    switch (action) {
      case "invite":
        console.log("convidar membros");
        break;
      case "remove":
        console.log("remover membros");
        break;
      case "export":
        console.log("exportar lista");
        break;
      default:
        break;
    }
  };

  return {
    handleAddMember,
    handleAddOrganizer,
    handleMemberAction,
    handleOrganizerAction,
  };
};
