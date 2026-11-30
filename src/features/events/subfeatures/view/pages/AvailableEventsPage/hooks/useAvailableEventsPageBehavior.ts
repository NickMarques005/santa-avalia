import { useEffect, useMemo } from "react";
import { useAvailableEventControls } from "./useAvailableEventControls";
import type { AvailableEventCategory } from "./useAvailableEventControls";
import { PAGE_SIZE } from "./useAvailableEventControls";
import type { CategoryItem } from "@/shared/types/controls/category.types";
import { FaCircleCheck, FaGlobe, FaPenToSquare } from "react-icons/fa6";
import { useAvailableEventsService } from "@/features/events/hooks/useAvailableEventsService";
import { useAvailableEventsHighlightsService } from "@/features/events/hooks/useAvailableEventHighlightsService";

export function useAvailableEventsPageBehavior() {
  const controls = useAvailableEventControls();

  const {
    searchControls,
    categoryControls,
    statusFilterControls,
    periodFilterControls,
    updatedFilterControls,
    savedOnlyControls,
    sorterControls,
    paginationControls,
  } = controls;

  const service = useAvailableEventsService({
    search: searchControls.debouncedSearch || undefined,
    category: categoryControls.selected,
    sorter: sorterControls.selected,
    statusFilter: statusFilterControls.selected,
    periodFilter: periodFilterControls.selected,
    updatedFilter: updatedFilterControls.selected,
    savedOnly: savedOnlyControls.selected === "saved",
    page: paginationControls.currentPage,
    limit: PAGE_SIZE,
  });

  const highlightsService = useAvailableEventsHighlightsService();

  const counts = service.counts;

  const categories = useMemo<CategoryItem<AvailableEventCategory>[]>(
    () => [
      {
        label: "Todos",
        value: "all",
        icon: FaGlobe,
        count: counts?.all ?? (service.total || undefined),
      },
      {
        label: "Publicados",
        value: "published",
        icon: FaCircleCheck,
        count: counts?.published,
      },
      {
        label: "Rascunhos",
        value: "draft",
        icon: FaPenToSquare,
        count: counts?.draft,
      },
    ],
    [counts, service.total],
  );

  useEffect(() => {
    paginationControls.setTotalItems(service.total);
  }, [service.total, paginationControls.setTotalItems]);

  useEffect(() => {
    paginationControls.resetPage();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    searchControls.debouncedSearch,
    categoryControls.selected,
    statusFilterControls.selected,
    periodFilterControls.selected,
    updatedFilterControls.selected,
    savedOnlyControls.selected,
    sorterControls.selected,
  ]);

  return {
    controls,
    categories,

    data: {
      events: service.events,
      featuredEvents: service.featuredEvents,
      total: service.total,
      highlights: highlightsService.highlights,
    },

    status: {
      isEventsLoading: service.isEventsLoading,
      isEventsFetching: service.isEventsFetching,
      isEventsError: service.isEventsError,
      isFeaturedLoading: service.isFeaturedLoading,
      isHighlightsLoading: highlightsService.isLoading,
    },
  };
}
