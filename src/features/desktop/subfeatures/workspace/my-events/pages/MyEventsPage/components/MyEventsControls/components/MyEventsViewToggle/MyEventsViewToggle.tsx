import ToggleGroup from "@/shared/components/controls/toggle/group/ToggleGroup/index";
import type {
  ViewToggleOption,
  RenderViewType,
} from "@/shared/types/controls/view.types";
import type { ViewToggleControls } from "@/shared/types/controls/control.types";
import { LuCalendarFold, LuGrid2X2, LuList } from "react-icons/lu";

const viewOptions: ViewToggleOption<RenderViewType>[] = [
  {
    value: "grid",
    icon: LuGrid2X2,
    ariaLabel: "Visualizar em grade",
  },
  {
    value: "list",
    icon: LuList,
    ariaLabel: "Visualizar em lista",
  },
  {
    value: "calendar",
    icon: LuCalendarFold,
    ariaLabel: "Visualizar em calendário",
  },
];

const MyEventsViewToggle = ({
  selected,
  onChange,
}: ViewToggleControls<RenderViewType>) => {
  return (
    <ToggleGroup
      options={viewOptions}
      value={selected ?? "grid"}
      onChange={onChange}
      variant="square"
    />
  );
};

export default MyEventsViewToggle;
