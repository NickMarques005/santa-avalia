import React, { useMemo } from "react";
import { LuX } from "react-icons/lu";
import EventMemberSearchField from "@/features/events/components/EventMemberSearchField";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import type { EventMember } from "@/features/events/types/event.types";
import type { AssignedTaskUser } from "@/features/tasks/types/task.types";
import { AssigneesFieldProps } from "./types";
import styles from "./AssigneesField.module.scss";

function toAssignedTaskUser(member: EventMember): AssignedTaskUser {
  return { id: member.id, name: member.name, username: member.username, avatarUrl: member.avatar };
}

// Assignees de task event/project — sempre validados contra os membros do
// evento (nunca contra snapshot de grupo de projeto, ver RDN Tasks §2/§8).
const AssigneesField: React.FC<AssigneesFieldProps> = ({ eventId, value, onChange, disabled }) => {
  const excludedIds = useMemo(() => new Set(value.map((v) => v.id)), [value]);

  const handleSelect = (member: EventMember) => {
    if (excludedIds.has(member.id)) return;
    onChange([...value, toAssignedTaskUser(member)]);
  };

  const handleRemove = (id: string) => {
    onChange(value.filter((v) => v.id !== id));
  };

  return (
    <div className={styles.wrapper}>
      {value.length > 0 && (
        <div className={styles.selectedList}>
          {value.map((assignee) => (
            <div key={assignee.id} className={styles.selectedRow}>
              {assignee.avatarUrl ? (
                <img src={assignee.avatarUrl} alt={assignee.name} className={styles.avatar} />
              ) : (
                <div className={styles.avatarFallback}>{assignee.name.charAt(0).toUpperCase()}</div>
              )}
              <span className={styles.name}>{assignee.name}</span>
              <IconToggleButton
                icon={LuX}
                iconSize={12}
                ariaLabel={`Remover ${assignee.name}`}
                title="Remover assignee"
                variant="ghost"
                scheme="neutral"
                size="xs"
                onClick={() => handleRemove(assignee.id)}
                disabled={disabled}
              />
            </div>
          ))}
        </div>
      )}

      <EventMemberSearchField
        eventId={eventId}
        onSelect={handleSelect}
        excludedIds={excludedIds}
        disabled={disabled || !eventId}
        resultsLimit={5}
      />
    </div>
  );
};

export default AssigneesField;
