

export const useViewedProfileActions = () => {
  const handleAddToEvent = (id: string) => {
    // Ex: abrir modal, dispatch context etc
    console.log("useProfileActions: adicionar ao evento ->", id);
  };

  const handleMessage = (id: string) => {
    console.log("useProfileActions: enviar mensagem ->", id);
  };

  return { handleAddToEvent, handleMessage };
};

export default useViewedProfileActions;