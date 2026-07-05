import UnderlineFilterGroup from "@/shared/components/filter/UnderlineFilterGroup";
import { NotificationFiltersProps } from "./types";
import { notificationCategoryOptions } from "@/shared/constants/options/filter/notification/NotificationFilter.options";

const NotificationFilters = ({
  selected,
  onChange,
}: NotificationFiltersProps) => {
  return (
    <UnderlineFilterGroup
      options={notificationCategoryOptions}
      onChange={onChange}
      selected={selected}
    />
  );
};

export default NotificationFilters;
