import baseStyles from "@shared-styles/sections/_desktop-section.module.scss";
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
  const {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    statusFilter,
    setStatusFilter,
    periodFilter,
    setPeriodFilter,
    updatedFilter,
    setUpdatedFilter,
    categories,
    selectedSorter,
    setSelectedSorter,
    viewMode,
    onViewModeChange,
    viewToggleOptions,
    currentPage,
    totalPages,
    onPageChange,
    events,
    featuredEvents,
    total,
    highlights,
    isHighlightsLoading,
    isEventsLoading,
    isEventsFetching,
    isFeaturedLoading,
    isSearching,
  } = useAvailableEventsPageBehavior();

  const isLoading = isEventsLoading || isEventsFetching;
  const showFeatured =
    (!isSearching && featuredEvents.length > 0) || isFeaturedLoading;

  return (
    <section className={baseStyles.container}>
      <div className={baseStyles.wrapper}>
        <div className={baseStyles.customPageContent}>
          <AvailableEventsHeader
            highlights={highlights}
            isLoading={isHighlightsLoading}
            statusFilter={statusFilter}
            onStatusFilterChange={setStatusFilter}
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
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                selectedSorter={selectedSorter}
                setSelectedSorter={setSelectedSorter}
                statusFilter={statusFilter}
                setStatusFilter={setStatusFilter}
                periodFilter={periodFilter}
                setPeriodFilter={setPeriodFilter}
                updatedFilter={updatedFilter}
                setUpdatedFilter={setUpdatedFilter}
              />

              {showFeatured && (
                <>
                  <FeaturedEventsSection
                    items={featuredEvents}
                    isLoading={isFeaturedLoading}
                  />
                  <BaseDivider maxWidth="70%" style={{ alignSelf: "center" }} />
                </>
              )}

              <AllEventsSection
                resultCount={total}
                searchQuery={searchQuery}
                viewMode={viewMode ?? "grid"}
                onViewModeChange={onViewModeChange}
                viewToggleOptions={viewToggleOptions}
                statusFilter={statusFilter}
                onClearStatusFilter={() => setStatusFilter(undefined)}
                periodFilter={periodFilter}
                onClearPeriodFilter={() => setPeriodFilter(undefined)}
                updatedFilter={updatedFilter}
                onClearUpdatedFilter={() => setUpdatedFilter(undefined)}
                isLoading={isLoading}
              >
                <AvailableEventsViewRenderer
                  viewMode={viewMode ?? "grid"}
                  pageEvents={events}
                  isLoading={isLoading}
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={onPageChange}
                />
              </AllEventsSection>
            </div>
          </SectionGrid>
        </div>
      </div>
    </section>
  );
};

export default AvailableEventsPage;
