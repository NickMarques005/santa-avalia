import useEventNavigation from "@/shared/hooks/navigation/nav-types/useEventNavigation";
import { MyEventItem } from "@/features/events/types/event.item.types";

export const useMyEventSelection = () => {
  const { navigateToEventEditRoot } = useEventNavigation();

  const handleSelectEvent = (event: MyEventItem) => {
    const id = event.id;
    if (!id) {
      console.warn("Evento sem id — não é possível navegar:", event);
      return;
    }
    navigateToEventEditRoot(id);
  };

  return {
    handleSelectEvent,
  };
};
