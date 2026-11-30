import { LuFilter, LuCalendarRange, LuHistory } from "react-icons/lu";
import ToggleGroup from "@/shared/components/controls/toggle/group/ToggleGroup";

import styles from "./AllEventsSection.module.scss";
import BasePillCard from "@/shared/components/display/card/_base/BasePillCard";
import images from "@/shared/utils/ui/images/images";
import {
  EVENT_LIFECYCLE_FILTER_MAP,
  GLOBAL_PERIOD_FILTER_MAP,
} from "@/shared/constants/controls/filter/filterMap";
import { AllEventsSectionProps } from "./types";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";

const AllEventsSection = ({
  resultCount,
  searchQuery,
  isLoading = false,
  viewMode,
  onViewModeChange,
  viewToggleOptions,
  statusFilter,
  onClearStatusFilter,
  periodFilter,
  onClearPeriodFilter,
  updatedFilter,
  onClearUpdatedFilter,
  children,
}: AllEventsSectionProps) => {
  const trimmedQuery = searchQuery.trim();
  const isSearching = trimmedQuery.length > 0;
  const hasActiveFilters =
    isSearching || !!statusFilter || !!periodFilter || !!updatedFilter;
  const isEmpty = !isLoading && resultCount === 0;

  return (
    <div className={styles.allEventsSection}>
      <div className={styles.allEventsHeader}>
        <div className={styles.leftContainer}>
          {isSearching ? (
            <h2 className={styles.allEventsTitle}>
              Resultados para{" "}
              <span className={styles.searchTerm}>
                &ldquo;{trimmedQuery}&rdquo;
              </span>
            </h2>
          ) : (
            <h2 className={styles.allEventsTitle}>Todos os eventos</h2>
          )}

          {statusFilter && (
            <BasePillCard
              label={EVENT_LIFECYCLE_FILTER_MAP[statusFilter].label}
              icon={<LuFilter size={14} />}
              background="#ffe5e5"
              color="#de1212"
              onCancel={onClearStatusFilter}
            />
          )}

          {periodFilter && (
            <BasePillCard
              label={GLOBAL_PERIOD_FILTER_MAP[periodFilter].label}
              icon={<LuCalendarRange size={14} />}
              background="#ffe5e5"
              color="#de1212"
              onCancel={onClearPeriodFilter}
            />
          )}

          {updatedFilter && (
            <BasePillCard
              label={`Atualizado: ${GLOBAL_PERIOD_FILTER_MAP[updatedFilter].label}`}
              icon={<LuHistory size={14} />}
              background="#ffe5e5"
              color="#de1212"
              onCancel={onClearUpdatedFilter}
            />
          )}
        </div>

        <div className={styles.rightContainer}>
          <span className={styles.resultCount}>
            {resultCount} resultado{resultCount !== 1 ? "s" : ""}
          </span>
          <ToggleGroup
            options={viewToggleOptions}
            value={viewMode}
            onChange={onViewModeChange}
            variant="square"
          />
        </div>
      </div>

      {isEmpty && !isLoading ? (
        <EmptyStateFallback
          illustrationSrc={images.state_images.illustrations.large_not_found}
          title={
            hasActiveFilters
              ? "Nenhum evento encontrado"
              : "Nenhum evento disponível"
          }
          description={
            hasActiveFilters
              ? "Tente ajustar os filtros ou o termo de busca."
              : "Ainda não há eventos cadastrados nesta categoria."
          }
          size={"medium"}
          style={{ gap: 0 }}
        />
      ) : (
        children
      )}
    </div>
  );
};

export default AllEventsSection;
