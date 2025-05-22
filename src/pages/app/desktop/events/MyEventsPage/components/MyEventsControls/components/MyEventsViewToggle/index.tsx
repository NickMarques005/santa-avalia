import { useCallback, useState } from "react";
import { BaseIcon } from "@/shared-components/icon/BaseIcon";
import { ToggleGroup } from "@/shared-components/toggle/group/ToggleGroup";
import { ToggleOption } from "@/types/components/ToggleTypes";

const MyEventsViewToggle = () => {
    const [viewMode, setViewMode] = useState<ToggleOption["value"]>("grid");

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

    const handleViewMode = (value: string) => {
        setViewMode(value);
    }

    return (
        <ToggleGroup
            options={myEventViewToggleOptions}
            value={viewMode}
            onChange={handleViewMode}
        />
    );
};

export default MyEventsViewToggle;
