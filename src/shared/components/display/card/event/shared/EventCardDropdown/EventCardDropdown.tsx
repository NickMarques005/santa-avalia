// src/shared/components/display/card/event/EventCardDropdown/EventCardDropdown.tsx
import React, { useCallback, useState } from "react";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import IconButton from "@mui/material/IconButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Tooltip from "@mui/material/Tooltip";
import {
  LuEye,
  LuFolder,
  LuUsers,
  LuMessageSquare,
  LuSettings2,
  LuEllipsis,
} from "react-icons/lu";
import {
  isIdentifierInOrganizerIds,
  userCanBeEventOrganizer,
} from "@/shared/utils/permissions/eventOrganizerPermissions";
import { userHasManagementPermission } from "@/shared/utils/permissions/userPermissions";
import {
  EventCardDropdownMenuOption,
  EventCardDropdownProps,
  EventMenuAction,
} from "./types";

const MENU_OPTIONS: EventCardDropdownMenuOption[] = [
  {
    key: "view",
    label: "Visualizar Evento",
    icon: LuEye,
  },
  {
    key: "manage_resources",
    label: "Gerenciar Recursos",
    icon: LuFolder,
    requiresManagementRole: true,
  },
  {
    key: "manage_members",
    label: "Gerenciar Membros",
    icon: LuUsers,
    requiresManagementRole: true,
  },
  {
    key: "conversations",
    label: "Ver Conversas",
    icon: LuMessageSquare,
    requiresManagementRole: true,
  },
  {
    key: "settings",
    label: "Configurações",
    icon: LuSettings2,
    requiresOrganizer: true,
  },
];

const EventCardDropdown: React.FC<EventCardDropdownProps> = ({
  event,
  currentUser = null,
  onAction,
}) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleOpen = (e: React.MouseEvent<HTMLElement>) =>
    setAnchorEl(e.currentTarget);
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
    (action: EventMenuAction) => {
      handleClose();
      onAction?.(action, { event });
    },
    [event, onAction],
  );

  return (
    <>
      <Tooltip title="Opções">
        <IconButton
          aria-label="Opções do evento"
          aria-controls={open ? "event-card-menu" : undefined}
          aria-haspopup="true"
          aria-expanded={open ? "true" : undefined}
          onClick={handleOpen}
          size="small"
        >
          <LuEllipsis size={18} color={open ? "#dddddd" : "#fff"} />
        </IconButton>
      </Tooltip>

      <Menu
        id="event-card-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
        slotProps={{ paper: { elevation: 6 } }}
      >
        {MENU_OPTIONS.map((opt) => {
          if (opt.requiresOrganizer && !canManage) return null;
          if (opt.requiresManagementRole && !hasManagementRole && !canManage)
            return null;

          const Icon = opt.icon;
          return (
            <MenuItem key={opt.key} onClick={() => handleAction(opt.key)} dense>
              <ListItemIcon>
                <Icon size={16} color="currentColor" aria-hidden="true" />
              </ListItemIcon>
              <ListItemText>{opt.label}</ListItemText>
            </MenuItem>
          );
        })}
      </Menu>
    </>
  );
};

export default EventCardDropdown;
