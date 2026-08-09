import ToggleGroup from "@/shared/components/controls/toggle/group/ToggleGroup/index";
import type { ViewToggleOption } from "@/shared/types/controls/view.types";
import type { ViewToggleControls } from "@/shared/types/controls/control.types";
import { LuLayoutGrid, LuList } from "react-icons/lu";
import { EventFormViewType } from "../../types.ts/event-form.types";

const viewOptions: ViewToggleOption<EventFormViewType>[] = [
  { value: "grid", icon: LuLayoutGrid, ariaLabel: "Visualizar em grade" },
  { value: "list", icon: LuList, ariaLabel: "Visualizar em lista" },
];

const EventFormViewToggle = ({
  selected,
  onChange,
}: ViewToggleControls<EventFormViewType>) => (
  <ToggleGroup
    options={viewOptions}
    value={selected ?? "grid"}
    onChange={onChange}
    variant="square"
  />
);

export default EventFormViewToggle;
