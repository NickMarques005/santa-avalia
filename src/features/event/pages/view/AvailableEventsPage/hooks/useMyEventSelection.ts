import useEventNavigation from "@/shared/hooks/navigation/nav-types/useEventNavigation";
import { useResourceSelection } from "@/shared/hooks/resource/useResourceSelection";
import { AcademicEvent } from "@/shared/types/features/event/event.types";

export const useMyEventSelection = () => {
  const { hardNavigateToEventEditRoot } = useEventNavigation();
  const { handleSelectResourceBySlug } = useResourceSelection();

  const handleSelectEvent = (event: AcademicEvent) => {
    const slug = event.slug;
    handleSelectResourceBySlug({ slug, onNavigate: hardNavigateToEventEditRoot});
  };

  return {
    handleSelectEvent,
  };
};
