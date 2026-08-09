import ScreenFrame from "@/shared/components/composition/screen/ScreenFrame";
import styles from "./AvailableEventsPage.module.scss";

import AvailableEventsHeader from "./components/AvailableEventsHeader/AvailableEventsHeader";
import AvailableEventsControls from "./components/AvailableEventsControls/AvailableEventsControls";
import AvailableEventsViewRenderer from "./components/AvailableEventsViewRenderer";
import AllEventsSection from "./components/AllEventsSection";
import FeaturedEventsSection from "./components/FeaturedEventsSection";
import SectionGrid from "@/shared/components/composition/grid/SectionGrid";
import BaseDivider from "@/shared/components/primitives/divider/BaseDivider";
import { useAvailableEventsPageBehavior } from "./hooks/useAvailableEventsPageBehavior";

const AvailableEventsPage: React.FC = () => {
  const { controls, categories, data, status } =
    useAvailableEventsPageBehavior();

  const {
    searchControls,
    categoryControls,
    statusFilterControls,
    periodFilterControls,
    updatedFilterControls,
    sorterControls,
    viewToggleControls,
    viewToggleOptions,
    paginationControls,
    isSearching,
  } = controls;

  const isLoading = status.isEventsLoading || status.isEventsFetching;
  const showFeatured =
    (!isSearching && data.featuredEvents.length > 0) ||
    status.isFeaturedLoading;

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
          />

          {showFeatured && (
            <>
              <FeaturedEventsSection
                items={data.featuredEvents}
                isLoading={status.isFeaturedLoading}
              />
              <BaseDivider maxWidth="70%" style={{ alignSelf: "center" }} />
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
    </ScreenFrame>
  );
};

export default AvailableEventsPage;
