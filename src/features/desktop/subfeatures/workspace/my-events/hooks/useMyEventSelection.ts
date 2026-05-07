import useEventNavigation from "@/shared/hooks/navigation/nav-types/useEventNavigation";
import { AcademicEvent } from "@/shared/types/features/event/event.types";

export const useMyEventSelection = () => {
  const { hardNavigateToEventEditRoot } = useEventNavigation();

  const handleSelectEvent = (event: AcademicEvent) => {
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
