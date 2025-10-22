import { FC, useCallback } from "react";
import styles from "./EventMemberGroupControls.module.scss";
import { EventMemberGroupControlsProps } from "./types";
import SecondaryButton from "@/shared/components/toggle/button/SecondaryButton";
import { defaultOrganizerActionDropdownOptions } from "@/shared/constants/options/dropdown/event/eventOrganizerActionDropdown.options";
import { defaultMemberActionDropdownOptions } from "@/shared/constants/options/dropdown/event/eventMemberActionDropdown.options";
import ActionDropdown from "@/shared/components/dropdown/ActionDropdown";

const EventMemberGroupControls: FC<EventMemberGroupControlsProps> = ({
    onAdd,
    onAction,
    addLabel = "Adicionar",
    isOrganizerControls = false
}) => {
    const handleChange = useCallback(
        (value: string) => {
            onAction(value);
        },
        [onAction]
    );

    return (
        <div className={styles.groupControls}>
            <SecondaryButton
                onClick={onAdd}
                text={addLabel}
                iconLeftName="FaUserPlus"
                iconLeftSize={18}
                variant="default"
                autoIconPadding
            />

            <div className={styles.dropdownWrap}>
                <ActionDropdown
                    actions={
                        isOrganizerControls
                            ? defaultOrganizerActionDropdownOptions
                            :
                            defaultMemberActionDropdownOptions}
                    onSelect={handleChange}
                    variant="toggle-icon-light"
                    ariaLabel="Mais ações"
                    iconSize={20}
                />
            </div>
        </div>
    );
};

export default EventMemberGroupControls;
