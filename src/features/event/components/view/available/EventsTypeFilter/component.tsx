import React from "react";
import { EventsTypeFilterProps } from "./types";
import PillFilterGroup from "@/shared/components/filter/PillFilterGroup";

const EventsTypeFilter: React.FC<EventsTypeFilterProps> = ({
    categories,
    selected,
    onSelect,
    className = ""
}) => {
    return (
        <PillFilterGroup
            options={categories}
            selected={selected}
            onChange={onSelect}
            variant="category"
            showIcons={true}
            iconSize={16}
            className={className}
        />
    );
};

export default EventsTypeFilter;