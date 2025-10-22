import BaseIcon from "@/shared/components/icon/BaseIcon/index";
import ToggleGroup from "@/shared/components/toggle/group/ToggleGroup/index";
import { ToggleOption } from "@/shared/types/components/toggle.types";
import { ViewToggleControls } from "@/shared/types/controls/control.types";

const MyEventsViewToggle = ({
    selected,
    onChange
}: ViewToggleControls) => {

    const myEventViewToggleOptions: ToggleOption[] = [
        {
            value: "grid",
            icon: <BaseIcon name="FaGrip" size={18} />,
            ariaLabel: "Visualizar em grade",
        },
        {
            value: "list",
            icon: <BaseIcon name="FaList" size={18} />,
            ariaLabel: "Visualizar em lista",
        },
        {
            value: "calendar",
            icon: <BaseIcon name="FaCalendar" size={18} />,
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
