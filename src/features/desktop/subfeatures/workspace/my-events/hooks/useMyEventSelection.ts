import useEventNavigation from "@/shared/hooks/navigation/nav-types/useEventNavigation";
import { MyEventItem } from "@/shared/types/features/event/event.item.types";

export const useMyEventSelection = () => {
  const { hardNavigateToEventEditRoot } = useEventNavigation();

  const handleSelectEvent = (event: MyEventItem) => {
    const slug = event.slug;
    if (!slug) {
      console.warn("Evento sem slug — não é possível navegar:", event);
      return;
    }
    hardNavigateToEventEditRoot(slug);
  };

  return {
    handleSelectEvent,
  };
};
