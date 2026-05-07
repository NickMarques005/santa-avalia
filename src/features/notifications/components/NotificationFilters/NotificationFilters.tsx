import UnderlineFilterGroup from "@/shared/components/filter/UnderlineFilterGroup";

import { NotificationFiltersProps } from "./types";
import { notificationFilterOptions } from "@/shared/constants/options/filter/notification/NotificationFilter.options";

const NotificationFilters = ({
  selected,
  onChange,
}: NotificationFiltersProps) => {
  return (
    <UnderlineFilterGroup
      options={notificationFilterOptions}
      onChange={onChange}
      selected={selected}
    />
  );
};

export default NotificationFilters;
