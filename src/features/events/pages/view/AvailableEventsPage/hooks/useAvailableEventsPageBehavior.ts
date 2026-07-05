import { useEffect, useMemo } from "react";
import {
  useAvailableEventsFilters,
  type AvailableEventCategory,
} from "./useAvailableEventsFilters";
import { useAvailableEventsSorter } from "./useAvailableEventsSorter";
import {
  useAvailableEventsPagination,
  PAGE_SIZE,
} from "./useAvailableEventsPagination";
import { useAvailableEventsView } from "./useAvailableEventsView";
import type { CategoryItem } from "@/shared/types/controls/category.types";
import { FaCircleCheck, FaGlobe, FaPenToSquare } from "react-icons/fa6";
import { useAvailableEventsService } from "@/shared/hooks/api/event/useAvailableEventsService";
import { useAvailableEventsHighlightsService } from "@/shared/hooks/api/event/useAvailableEventHighlightsService";

export function useAvailableEventsPageBehavior() {
  const filters = useAvailableEventsFilters();
  const sorter = useAvailableEventsSorter();
  const pagination = useAvailableEventsPagination();
  const view = useAvailableEventsView();

  const service = useAvailableEventsService({
    search: filters.searchQuery || undefined,
    category: filters.selectedCategory,
    sorter: sorter.selectedSorter,
    statusFilter: filters.statusFilter,
    periodFilter: filters.periodFilter,
    updatedFilter: filters.updatedFilter,
    page: pagination.currentPage,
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

  const isSearching = filters.searchQuery.trim().length > 0;

  useEffect(() => {
    pagination.setTotalItems(service.total);
  }, [service.total, pagination.setTotalItems]);

  useEffect(() => {
    pagination.resetPage();
  }, [
    filters.searchQuery,
    filters.selectedCategory,
    filters.statusFilter,
    filters.periodFilter,
    filters.updatedFilter,
    sorter.selectedSorter,
    pagination.resetPage,
  ]);

  return {
    // Filters
    searchQuery: filters.searchQuery,
    setSearchQuery: filters.setSearchQuery,
    selectedCategory: filters.selectedCategory,
    setSelectedCategory: filters.setSelectedCategory,
    statusFilter: filters.statusFilter,
    setStatusFilter: filters.setStatusFilter,
    periodFilter: filters.periodFilter,
    setPeriodFilter: filters.setPeriodFilter,
    updatedFilter: filters.updatedFilter,
    setUpdatedFilter: filters.setUpdatedFilter,
    categories,
    isFilterActive: filters.isFilterActive,
    isSearching,

    // Sorter
    selectedSorter: sorter.selectedSorter,
    setSelectedSorter: sorter.setSelectedSorter,

    // View
    viewMode: view.viewMode,
    onViewModeChange: view.onViewModeChange,
    viewToggleOptions: view.viewToggleOptions,

    // Pagination
    currentPage: pagination.currentPage,
    totalPages: pagination.totalPages,
    onPageChange: pagination.onPageChange,

    // Data — events list
    events: service.events,
    featuredEvents: service.featuredEvents,
    total: service.total,

    // Data — highlights (header)
    highlights: highlightsService.highlights,
    isHighlightsLoading: highlightsService.isLoading,

    // States
    isEventsLoading: service.isEventsLoading,
    isEventsFetching: service.isEventsFetching,
    isEventsError: service.isEventsError,
    isFeaturedLoading: service.isFeaturedLoading,
  };
}
