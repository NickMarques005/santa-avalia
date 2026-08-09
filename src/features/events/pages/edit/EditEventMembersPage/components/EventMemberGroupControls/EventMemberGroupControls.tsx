import Button from "@/shared/components/controls/toggle/button/Button";
import { FC, useCallback } from "react";
import styles from "./EventMemberGroupControls.module.scss";
import { EventMemberGroupControlsProps } from "./types";
import { defaultOrganizerActionDropdownOptions } from "@/features/events/constants/eventOrganizerActionDropdown.options";
import { defaultMemberActionDropdownOptions } from "@/features/events/constants/eventMemberActionDropdown.options";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import { FaUserPlus } from "react-icons/fa6";

const EventMemberGroupControls: FC<EventMemberGroupControlsProps> = ({
  onAdd,
  onAction,
  addLabel = "Adicionar",
  isOrganizerControls = false,
}) => {
  const handleChange = useCallback(
    (value: string) => {
      onAction(value);
    },
    [onAction],
  );

  return (
    <div className={styles.groupControls}>
      <Button leftIcon={FaUserPlus} onClick={onAdd}>
        {addLabel}
      </Button>

      <div className={styles.dropdownWrap}>
        <ActionDropdown
          actions={
            isOrganizerControls
              ? defaultOrganizerActionDropdownOptions
              : defaultMemberActionDropdownOptions
          }
          onSelect={handleChange}
          ariaLabel="Mais ações"
          iconSize={20}
        />
      </div>
    </div>
  );
};

export default EventMemberGroupControls;
