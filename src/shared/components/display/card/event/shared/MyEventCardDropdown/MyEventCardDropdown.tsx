import React, { useCallback } from "react";
import { IconType } from "react-icons";
import {
  LuEllipsisVertical,
  LuEye,
  LuFolderOpen,
  LuMessageCircleMore,
  LuSettings,
  LuUsersRound,
} from "react-icons/lu";
import { MyEventCardDropdownProps, MyEventMenuAction } from "./types";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";

interface MenuOption {
  key: MyEventMenuAction;
  label: string;
  icon: IconType;
}

const MENU_OPTIONS: MenuOption[] = [
  { key: "view", label: "Visualizar Evento", icon: LuEye },
  { key: "manage_resources", label: "Gerenciar Recursos", icon: LuFolderOpen },
  { key: "manage_members", label: "Gerenciar Membros", icon: LuUsersRound },
  { key: "conversations", label: "Ver Conversas", icon: LuMessageCircleMore },
  { key: "settings", label: "Configurações", icon: LuSettings },
];

const MyEventCardDropdown: React.FC<MyEventCardDropdownProps> = ({
  event,
  onAction,
  buttonScheme = "white",
  buttonSize,
  iconSize = 20
}) => {
  // Permissões derivadas diretamente dos flags do MyEventItem
  const canManage = event.isUserOrganizer || event.canEditEvent || false;

  const handleAction = useCallback(
    (action: MyEventMenuAction) => {
      console.log(`[MyEventCardDropdown] action=${action}`, { eventId: event.id });
      onAction?.(action, { event });
    },
    [event, onAction],
  );

  const visibleOptions = MENU_OPTIONS.filter(({ key }) => {
    if (key === "manage_resources") return event.canEditEvent || canManage;
    if (key === "manage_members") return event.canManageMembers || canManage;
    if (key === "conversations") return event.canModerateChat || event.isEventMember;
    if (key === "settings") return event.canManageSettings || event.isUserOrganizer;
    return true; // "view" sempre visível
  }).map(({ key, label, icon }) => ({ value: key, label, icon }));

  return (
    <span onClick={(e) => e.stopPropagation()}>
      <ActionDropdown
        icon={LuEllipsisVertical}
        iconSize={iconSize}
        ariaLabel="Opções do evento"
        actions={visibleOptions}
        onSelect={(value) => handleAction(value as MyEventMenuAction)}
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