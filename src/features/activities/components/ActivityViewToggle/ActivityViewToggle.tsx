import ToggleGroup from "@/shared/components/controls/toggle/group/ToggleGroup/index";
import type {
  ViewToggleOption,
  RenderViewType,
} from "@/shared/types/controls/view.types";
import type { ViewToggleControls } from "@/shared/types/controls/control.types";
import { LuGrid2X2, LuList } from "react-icons/lu";

const viewOptions: ViewToggleOption<RenderViewType>[] = [
  { value: "list", icon: LuList, ariaLabel: "Visualizar em lista" },
  { value: "grid", icon: LuGrid2X2, ariaLabel: "Visualizar em grade" },
];

const ActivityViewToggle = ({
  selected,
  onChange,
}: ViewToggleControls<RenderViewType>) => {
  return (
    <ToggleGroup
      options={viewOptions}
      value={selected ?? "list"}
      onChange={onChange}
      variant="square"
    />
  );
};

export default ActivityViewToggle;
