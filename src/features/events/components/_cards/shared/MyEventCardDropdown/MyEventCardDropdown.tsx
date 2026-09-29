import React, { useCallback } from "react";
import {
  LuArchiveRestore,
  LuEllipsisVertical,
  LuEye,
  LuFolderOpen,
  LuSettings,
  LuUsersRound,
} from "react-icons/lu";
import { MyEventCardDropdownProps, MyEventMenuAction } from "./types";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";

const MENU_OPTIONS: ActionDropdownOption<MyEventMenuAction>[] = [
  {
    value: "view",
    label: "Visualizar Evento",
    icon: LuEye,
    hasBottomDivider: true,
  },
  {
    value: "manage_resources",
    label: "Gerenciar Recursos",
    icon: LuFolderOpen,
  },
  { value: "manage_members", label: "Gerenciar Membros", icon: LuUsersRound },
  { value: "settings", label: "Configurações", icon: LuSettings },
  { value: "unarchive", label: "Desarquivar", icon: LuArchiveRestore },
];

const MyEventCardDropdown: React.FC<MyEventCardDropdownProps> = ({
  event,
  onAction,
  buttonScheme = "white",
  buttonSize,
  iconSize = 20,
}) => {
  // Permissões derivadas diretamente dos flags do MyEventItem
  const canManage = event.isUserOrganizer || event.canEditEvent || false;

  const handleAction = useCallback(
    (action: MyEventMenuAction) => {
      console.log(`[MyEventCardDropdown] action=${action}`, {
        eventId: event.id,
      });
      onAction?.(action, { event });
    },
    [event, onAction],
  );

  const visibleOptions = MENU_OPTIONS.filter(({ value }) => {
    if (value === "manage_resources") return event.canEditEvent || canManage;
    if (value === "manage_members") return event.canManageMembers || canManage;
    if (value === "settings")
      return event.canManageSettings || event.isUserOrganizer;
    if (value === "unarchive") return !!event.isArchived && canManage;
    return true; // "view" sempre visível
  });

  return (
    <span onClick={(e) => e.stopPropagation()}>
      <ActionDropdown
        icon={LuEllipsisVertical}
        iconSize={iconSize}
        ariaLabel="Opções do evento"
        actions={visibleOptions}
        onSelect={(value) => handleAction(value)}
        buttonVariant="ghost"
        buttonScheme={buttonScheme}
        radius="circle"
        showChevron={false}
        dropdownMaxWidth={220}
        buttonSize={buttonSize}
      />
    </span>
  );
};

export default MyEventCardDropdown;
