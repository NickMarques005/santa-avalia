import ToggleGroup from "@/shared/components/controls/toggle/group/ToggleGroup/index";
import type { ViewToggleOption } from "@/shared/types/controls/view.types";
import type { ViewToggleControls } from "@/shared/types/controls/control.types";
import { LuLayoutGrid, LuList } from "react-icons/lu";
import { EventEvaluationViewType } from "../../types/event-evaluation.types";

const viewOptions: ViewToggleOption<EventEvaluationViewType>[] = [
  { value: "grid", icon: LuLayoutGrid, ariaLabel: "Visualizar em grade" },
  { value: "list", icon: LuList, ariaLabel: "Visualizar em lista" },
];

const EventEvaluationViewToggle = ({ selected, onChange }: ViewToggleControls<EventEvaluationViewType>) => (
  <ToggleGroup options={viewOptions} value={selected ?? "grid"} onChange={onChange} variant="square" />
);

export default EventEvaluationViewToggle;
