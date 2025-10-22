// AvailableEventsControls.tsx
import React from "react";
import styles from "./AvailableEventsControls.module.scss";
import { AvailableEventsControlsProps } from "./types";
import EventsTypeFilter from "../EventsTypeFilter";
import EventsSearchInput from "../EventsSearchInput";

const AvailableEventsControls: React.FC<AvailableEventsControlsProps> = ({
  categories,
  selectedCategory,
  setSelectedCategory,
  searchQuery,
  setSearchQuery,
  className = "",
}) => {
  return (
    <div className={`${styles.controlsSection} ${className}`}>
      <div className={styles.controlsWrapper}>
        <div className={styles.filterSection}>
          <EventsTypeFilter
            categories={categories}
            selected={selectedCategory}
            onSelect={setSelectedCategory}
          />
        </div>

        <EventsSearchInput
          value={searchQuery}
          onChange={setSearchQuery}
          className={styles.searchContainer}
        />
      </div>
    </div>
  );
};

export default AvailableEventsControls;