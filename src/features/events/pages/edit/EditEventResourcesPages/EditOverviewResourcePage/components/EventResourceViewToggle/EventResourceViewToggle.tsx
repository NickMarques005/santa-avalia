import ToggleGroup from "@/shared/components/controls/toggle/group/ToggleGroup/index";
import type { ViewToggleOption } from "@/shared/types/controls/view.types";
import type { ViewToggleControls } from "@/shared/types/controls/control.types";
import { LuList, LuLayoutGrid } from "react-icons/lu";
import { ResourcesTableViewType } from "../../hooks/useEventResourcesControls";

const viewOptions: ViewToggleOption<ResourcesTableViewType>[] = [
  { value: "list", icon: LuList, ariaLabel: "Visualizar em lista" },
  { value: "grid", icon: LuLayoutGrid, ariaLabel: "Visualizar em grade" },
];

const EventResourcesViewToggle = ({
  selected,
  onChange,
}: ViewToggleControls<ResourcesTableViewType>) => (
  <ToggleGroup
    options={viewOptions}
    value={selected ?? "list"}
    onChange={onChange}
    variant="square"
  />
);

export default EventResourcesViewToggle;
