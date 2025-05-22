import { BaseIcon } from "@/shared-components/icon/BaseIcon/index";
import { ToggleGroup } from "@/shared-components/toggle/group/ToggleGroup/index";
import { ToggleOption } from "@/types/components/ToggleTypes";
import { ViewToggleControls } from "@/types/pages/desktop/MyEventsControlsTypes";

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
        />
    );
};

export default MyEventsViewToggle;
