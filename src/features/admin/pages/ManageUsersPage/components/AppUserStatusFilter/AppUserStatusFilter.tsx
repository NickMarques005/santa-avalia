import React from "react";
import PillFilterGroup from "@/shared/components/filter/PillFilterGroup";
import { AppUserStatusFilterProps } from "./types";

const AppUserStatusFilter: React.FC<AppUserStatusFilterProps> = ({
  categories,
  selected,
  onSelect,
  className = "",
}) => {
  return (
    <PillFilterGroup
      options={categories}
      selected={selected}
      onChange={onSelect}
      variant="category-blue"
      showIcons={true}
      iconSize={16}
      className={className}
    />
  );
};

export default AppUserStatusFilter;
