import React, { useCallback, useState } from "react";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import IconButton from "@mui/material/IconButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Tooltip from "@mui/material/Tooltip";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import { isIdentifierInOrganizerIds, userCanBeEventOrganizer } from "@/shared/utils/permissions/eventOrganizerPermissions";
import { MyEventCardDropdownProps, MyEventMenuAction } from "./types";
import { userHasManagementPermission } from "@/shared/utils/permissions/userPermissions";

const MENU_OPTIONS: { key: MyEventMenuAction; label: string; icon: string; requiresOrganizer?: boolean, requiresManagementRole?: boolean }[] = [
  { key: "view", label: "Visualizar Evento", icon: "FaEye" },
  { key: "manage_resources", label: "Gerenciar Recursos", icon: "FaFolderOpen", requiresManagementRole: true },
  { key: "manage_members", label: "Gerenciar Membros", icon: "FaUsers", requiresManagementRole: true },
  { key: "conversations", label: "Ver Conversas", icon: "FaComments", requiresManagementRole: true },
  { key: "settings", label: "Configurações", icon: "FaGear", requiresOrganizer: true },
];

const MyEventCardDropdown: React.FC<MyEventCardDropdownProps> = ({ event, currentUser = null, onAction }) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleOpen = (e: React.MouseEvent<HTMLElement>) => setAnchorEl(e.currentTarget);
  const handleClose = () => setAnchorEl(null);

  // permission check: organizer (explicit) OR role-based organizer allowed
  const isOrganizer = isIdentifierInOrganizerIds(event.organizerIds ?? [], currentUser);
  const hasOrganizerRole = userCanBeEventOrganizer(currentUser);
  const hasManagementRole = userHasManagementPermission(currentUser);

  const canManage = Boolean(isOrganizer || hasOrganizerRole || hasManagementRole);

  const handleAction = useCallback(
    (action: MyEventMenuAction) => {
      // fechar menu primeiro
      handleClose();

      // default behavior: apenas log por enquanto
      console.log(`[MyEventCardDropdown] action=${action}`, { eventId: event?.id ?? null, title: event?.name });

      if (onAction) {
        try {
          onAction(action, { event });
        } catch (err) {
          console.error("onAction callback error", err);
        }
      }

      // switch stub example (troque para navegação / abrir modal / etc)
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
    [event, onAction]
  );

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
          <BaseIcon name="FaEllipsisVertical" size={18} color={open ? "#dddddd" : "#fff"} />
        </IconButton>
      </Tooltip>

      <Menu
        id="my-event-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
        slotProps={{
            paper: { elevation: 6 }
        }}
      >
        {MENU_OPTIONS.map((opt) => {
          if (opt.requiresOrganizer && !canManage) return null;
          return (
            <MenuItem
              key={opt.key}
              onClick={() => handleAction(opt.key)}
              dense
            >
              <ListItemIcon>
                <BaseIcon name={opt.icon} size={16} />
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