// MyEventCardDropdown.tsx - Componente atualizado
import React, { useCallback, useState } from "react";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import IconButton from "@mui/material/IconButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Tooltip from "@mui/material/Tooltip";
import {
  isIdentifierInOrganizerIds,
  userCanBeEventOrganizer,
} from "@/shared/utils/permissions/eventOrganizerPermissions";
import { MyEventCardDropdownProps, MyEventMenuAction } from "./types";
import { userHasManagementPermission } from "@/shared/utils/permissions/userPermissions";
import { LuEllipsisVertical, LuEye, LuFolderOpen, LuMessageCircleMore, LuSettings, LuUsersRound } from "react-icons/lu";
import { IconType } from "react-icons";

const MENU_OPTIONS: {
  key: MyEventMenuAction;
  label: string;
  icon: IconType;
  requiresOrganizer?: boolean;
  requiresManagementRole?: boolean;
}[] = [
  {
    key: "view",
    label: "Visualizar Evento",
    icon: LuEye,
  },
  {
    key: "manage_resources",
    label: "Gerenciar Recursos",
    icon: LuFolderOpen,
    requiresManagementRole: true,
  },
  {
    key: "manage_members",
    label: "Gerenciar Membros",
    icon: LuUsersRound,
    requiresManagementRole: true,
  },
  {
    key: "conversations",
    label: "Ver Conversas",
    icon: LuMessageCircleMore,
    requiresManagementRole: true,
  },
  {
    key: "settings",
    label: "Configurações",
    icon: LuSettings,
    requiresOrganizer: true,
  },
];

const MyEventCardDropdown: React.FC<MyEventCardDropdownProps> = ({
  event,
  currentUser = null,
  onAction,
  theme = "dark",
}) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleOpen = (e: React.MouseEvent<HTMLElement>) => {
    e.stopPropagation();
    setAnchorEl(e.currentTarget);
  };
  const handleClose = () => setAnchorEl(null);
  const isOrganizer = isIdentifierInOrganizerIds(
    event.organizerIds ?? [],
    currentUser,
  );
  const hasOrganizerRole = userCanBeEventOrganizer(currentUser);
  const hasManagementRole = userHasManagementPermission(currentUser);
  const canManage = Boolean(
    isOrganizer || hasOrganizerRole || hasManagementRole,
  );
  const handleAction = useCallback(
    (action: MyEventMenuAction, e?: React.MouseEvent) => {
      if (e) {
        e.stopPropagation();
      }
      handleClose();
      console.log(`[MyEventCardDropdown] action=${action}`, {
        eventId: event?.id ?? null,
        title: event?.name,
      });
      if (onAction) {
        try {
          onAction(action, {
            event,
          });
        } catch (err) {
          console.error("onAction callback error", err);
        }
      }
      switch (action) {
        case "view":
          console.log("-> open view page/modal (implement)");
          break;
        case "manage_resources":
          console.log("-> open resources manager (implement)");
          break;
        case "manage_members":
          console.log("-> open members manager (implement)");
          break;
        case "conversations":
          console.log("-> open conversations (implement)");
          break;
        case "settings":
          console.log("-> open settings (implement)");
          break;
        default:
          break;
      }
    },
    [event, onAction],
  );

  const darkIconColor = open ? "#dddddd" : "#fff";
  const lightIconColor = open ? "#aaa" : "#9f9f9f"

  const iconColor = theme === "dark" ? darkIconColor : lightIconColor;

  return (
    <>
      <Tooltip title="Opções">
        <IconButton
          aria-label="Opções do evento"
          aria-controls={open ? "my-event-menu" : undefined}
          aria-haspopup="true"
          aria-expanded={open ? "true" : undefined}
          onClick={handleOpen}
          size="small"
        >
          <LuEllipsisVertical size={20} color={iconColor} />
        </IconButton>
      </Tooltip>

      <Menu
        id="my-event-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
        slotProps={{
          paper: {
            elevation: 6,
          },
        }}
      >
        {MENU_OPTIONS.map((opt) => {
          if (opt.requiresOrganizer && !canManage) return null;
          return (
            <MenuItem key={opt.key} onClick={() => handleAction(opt.key)} dense>
              <ListItemIcon>
                {opt.icon && <opt.icon size={20} color="currentColor" />}
              </ListItemIcon>
              <ListItemText>{opt.label}</ListItemText>
            </MenuItem>
          );
        })}
      </Menu>
    </>
  );
};
export default MyEventCardDropdown;
