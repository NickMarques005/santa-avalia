import React, { useCallback, useMemo } from "react";
import {
  LuEllipsisVertical,
  LuEye,
  LuArchive,
  LuArchiveRestore,
  LuTrash2,
  LuRotateCcw,
} from "react-icons/lu";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import { AdminEventCardDropdownProps } from "./types";
import type { AdminEventMenuAction } from "../../adminEventCard.types";

const AdminEventCardDropdown: React.FC<AdminEventCardDropdownProps> = ({
  event,
  mode,
  onAction,
  buttonScheme = "white",
  iconSize = 20,
}) => {
  const handleAction = useCallback(
    (action: AdminEventMenuAction) => {
      onAction?.(action, { event });
    },
    [event, onAction],
  );

  const options = useMemo<ActionDropdownOption<AdminEventMenuAction>[]>(() => {
    if (mode === "bin") {
      return [
        {
          value: "restore",
          label: "Restaurar",
          icon: LuRotateCcw,
          hasBottomDivider: true,
        },
        {
          value: "permanent_delete",
          label: "Excluir permanentemente",
          icon: LuTrash2,
          variant: "danger",
        },
      ];
    }

    return [
      {
        value: "view",
        label: "Visualizar evento",
        icon: LuEye,
        hasBottomDivider: true,
      },
      event.isArchived
        ? { value: "unarchive", label: "Desarquivar", icon: LuArchiveRestore }
        : { value: "archive", label: "Arquivar", icon: LuArchive },
      {
        value: "trash",
        label: "Mover para lixeira",
        icon: LuTrash2,
        variant: "danger",
        hasBottomDivider: true,
      },
    ];
  }, [mode, event]);

  return (
    <span onClick={(e) => e.stopPropagation()}>
      <ActionDropdown
        icon={LuEllipsisVertical}
        iconSize={iconSize}
        ariaLabel="Opções do evento"
        actions={options}
        onSelect={(value) => handleAction(value)}
        buttonVariant="ghost"
        buttonScheme={buttonScheme}
        radius="circle"
        showChevron={false}
        dropdownMaxWidth={280}
      />
    </span>
  );
};

export default AdminEventCardDropdown;
