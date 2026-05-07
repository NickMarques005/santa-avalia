import ToggleGroup from "@/shared/components/controls/toggle/group/ToggleGroup/index";
import { ToggleOption } from "@/shared/types/components/toggle.types";
import { ViewToggleControls } from "@/shared/types/controls/control.types";
import { LuCalendarFold, LuGrip, LuList } from "react-icons/lu";

const MyEventsViewToggle = ({ selected, onChange }: ViewToggleControls) => {
  const myEventViewToggleOptions: ToggleOption[] = [
    {
      value: "grid",
      icon: LuGrip,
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
  ] as const;

  return (
    <ToggleGroup
      options={myEventViewToggleOptions}
      value={selected}
      onChange={onChange}
      variant="square"
    />
  );
};

export default MyEventsViewToggle;
