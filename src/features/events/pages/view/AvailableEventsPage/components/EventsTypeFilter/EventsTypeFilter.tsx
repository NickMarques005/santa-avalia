import React from "react";
import { EventsTypeFilterProps } from "./types";
import PillFilterGroup from "@/shared/components/filter/PillFilterGroup";
import styles from "./EventsTypeFilter.module.scss";

const EventsTypeFilter: React.FC<EventsTypeFilterProps> = ({
  categories,
  selected,
  onSelect,
  className = "",
}) => {
  return (
    <div className={styles.filterWrapper}>
      <PillFilterGroup
        options={categories}
        selected={selected}
        onChange={onSelect}
        variant="category"
        showIcons={true}
        iconSize={16}
        showCount={true}
        className={className}
      />
    </div>
  );
};

export default EventsTypeFilter;
