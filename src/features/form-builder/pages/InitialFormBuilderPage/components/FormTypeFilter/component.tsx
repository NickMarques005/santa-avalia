import React from "react";
import PillFilterGroup from "@/shared/components/filter/PillFilterGroup";
import { FormTypeFilterProps } from "./types";

const FormTypeFilter: React.FC<FormTypeFilterProps> = ({
    options,
    selected,
    onSelect,
}) => {
    return (
        <PillFilterGroup
            options={options}
            selected={selected}
            onChange={onSelect}
            variant="category"
            showIcons={true}
            iconSize={16}
        />
    );
};

export default FormTypeFilter;