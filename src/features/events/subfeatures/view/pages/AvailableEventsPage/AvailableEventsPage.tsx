import ScreenFrame from "@/shared/components/composition/screen/ScreenFrame";
import styles from "./AvailableEventsPage.module.scss";

import AvailableEventsHeader from "./components/AvailableEventsHeader/AvailableEventsHeader";
import AvailableEventsControls from "./components/AvailableEventsControls/AvailableEventsControls";
import AvailableEventsViewRenderer from "./components/AvailableEventsViewRenderer";
import AllEventsSection from "./components/AllEventsSection";
import FeaturedEventsSection from "./components/FeaturedEventsSection";
import SectionGrid from "@/shared/components/composition/grid/SectionGrid";
import BaseDivider from "@/shared/components/primitives/divider/BaseDivider";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel";
import { useAvailableEventsPageBehavior } from "./hooks/useAvailableEventsPageBehavior";
import { useEventJoinAction } from "@/features/events/hooks/useEventJoinAction";
import useEventNavigation from "@/shared/hooks/navigation/nav-types/useEventNavigation";
import type { FeaturedEventItem } from "@/shared/types/event/event.item.types";

const AvailableEventsPage: React.FC = () => {
  const { controls, categories, data, status } =
    useAvailableEventsPageBehavior();
  const { navigateToEventEditRoot } = useEventNavigation();
  const { requestJoin, confirmationProps } = useEventJoinAction();

  // "Colaborar" do destaque: membro vai direto para o evento (raiz do edit event), como no menu dos cards.
  const handleSelectFeaturedEvent = (item: FeaturedEventItem) => {
    if (item.id) navigateToEventEditRoot(item.id);
  };

  const handleRequestJoinFeaturedEvent = (item: FeaturedEventItem) => {
    requestJoin({
      eventId: item.id,
      eventName: item.name ?? "",
      eventImageUrl: item.imageUrl,
      isDirect: !!item.allowsDirectJoin,
    });
  };

  const {
    searchControls,
    categoryControls,
    statusFilterControls,
    periodFilterControls,
    updatedFilterControls,
    savedOnlyControls,
    sorterControls,
    viewToggleControls,
    viewToggleOptions,
    paginationControls,
    isSearching,
  } = controls;

  const isLoading = status.isEventsLoading || status.isEventsFetching;
  const showFeatured =
    (!isSearching && data.featuredEvents.length > 0);

  return (
    <ScreenFrame bodyVariant="custom">
      <AvailableEventsHeader
        highlights={data.highlights}
        isLoading={status.isHighlightsLoading}
        statusFilter={statusFilterControls.selected}
        onStatusFilterChange={statusFilterControls.onChange}
      />

      <SectionGrid
        columns="1fr"
        gap="lg"
        fullHeight={false}
        className={styles.mainGrid}
      >
        <div className={styles.mainContent}>
          <AvailableEventsControls
            categories={categories}
            selectedCategory={categoryControls.selected}
            setSelectedCategory={categoryControls.onChange}
            searchQuery={searchControls.search}
            setSearchQuery={searchControls.onSearchChange}
            selectedSorter={sorterControls.selected}
            setSelectedSorter={sorterControls.onChange}
            statusFilter={statusFilterControls.selected}
            setStatusFilter={statusFilterControls.onChange}
            periodFilter={periodFilterControls.selected}
            setPeriodFilter={periodFilterControls.onChange}
            updatedFilter={updatedFilterControls.selected}
            setUpdatedFilter={updatedFilterControls.onChange}
            savedOnly={savedOnlyControls.selected}
            setSavedOnly={savedOnlyControls.onChange}
          />

          {showFeatured && (
            <>
              <FeaturedEventsSection
                items={data.featuredEvents}
                isLoading={status.isFeaturedLoading}
                onSelectEvent={handleSelectFeaturedEvent}
                onRequestJoin={handleRequestJoinFeaturedEvent}
              />
              <BaseDivider maxWidth="70%" style={{ alignSelf: "center" }} className={styles.featuredDivider} />
            </>
          )}

          <AllEventsSection
            resultCount={data.total}
            searchQuery={searchControls.search}
            viewMode={viewToggleControls.selected ?? "grid"}
            onViewModeChange={viewToggleControls.onChange}
            viewToggleOptions={viewToggleOptions}
            statusFilter={statusFilterControls.selected}
            onClearStatusFilter={() => statusFilterControls.onChange(undefined)}
            periodFilter={periodFilterControls.selected}
            onClearPeriodFilter={() => periodFilterControls.onChange(undefined)}
            updatedFilter={updatedFilterControls.selected}
            onClearUpdatedFilter={() =>
              updatedFilterControls.onChange(undefined)
            }
            isLoading={isLoading}
          >
            <AvailableEventsViewRenderer
              viewMode={viewToggleControls.selected ?? "grid"}
              pageEvents={data.events}
              isLoading={isLoading}
              currentPage={paginationControls.currentPage}
              totalPages={paginationControls.totalPages}
              onPageChange={paginationControls.onPageChange}
            />
          </AllEventsSection>
        </div>
      </SectionGrid>

      <ConfirmationFloatingPanel {...confirmationProps} />
    </ScreenFrame>
  );
};

export default AvailableEventsPage;
