import React, { useCallback, useMemo } from "react";
import {
  LuEye,
  LuFolder,
  LuUsers,
  LuMessageSquare,
  LuSettings2,
  LuEllipsis,
  LuPencil,
  LuHammer,
  LuLogIn,
  LuUserPlus,
} from "react-icons/lu";
import {
  AppEventCardDropdownMenuOption,
  AppEventCardDropdownProps,
  EventDropdownPermissionContext,
  EventMenuAction,
} from "./types";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";

const MENU_OPTIONS: AppEventCardDropdownMenuOption[] = [
  {
    key: "view",
    label: "Visualizar Evento",
    icon: LuEye,
    isVisible: () => true,
    hasBottomDivider: true,
  },
  {
    key: "collaborate",
    label: "Colaborar no Evento",
    description: "Acessar projetos, formulários e avaliações",
    icon: LuHammer,
    isVisible: (ctx) => ctx.isMember,
  },
  {
    key: "join",
    label: "Entrar no Evento",
    description: "Acesso imediato, sem aprovação",
    icon: LuLogIn,
    variant: "success",
    isVisible: (ctx) => !ctx.isMember && ctx.canDirectJoin,
    hasBottomDivider: true,
  },
  {
    key: "request_participation",
    label: "Solicitar Participação",
    description: "Sujeito à aprovação dos organizadores",
    icon: LuUserPlus,
    isVisible: (ctx) =>
      !ctx.isMember && !ctx.canDirectJoin && ctx.canRequestParticipation,
    hasBottomDivider: true,
  },
  {
    key: "edit",
    label: "Editar Evento",
    icon: LuPencil,
    isVisible: (ctx) => ctx.isOrganizer || ctx.canEditEvent,
  },
  {
    key: "manage_resources",
    label: "Gerenciar Recursos",
    description: "Formulários, projetos e materiais do evento",
    icon: LuFolder,
    isVisible: (ctx) => ctx.isOrganizer || ctx.canAccessAnyManagement,
  },
  {
    key: "manage_members",
    label: "Gerenciar Membros",
    description: "Avaliadores, organizadores e participantes",
    icon: LuUsers,
    isVisible: (ctx) => ctx.isOrganizer || ctx.canManageMembers,
  },
  {
    key: "conversations",
    label: "Ver Conversas",
    icon: LuMessageSquare,
    isVisible: (ctx) => ctx.isMember,
    hasBottomDivider: true,
  },
  {
    key: "settings",
    label: "Configurações",
    icon: LuSettings2,
    isVisible: (ctx) => ctx.isOrganizer || ctx.canManageSettings,
  },
];

const AppEventCardDropdown: React.FC<AppEventCardDropdownProps> = ({
  event,
  iconSize,
  onAction,
  isGlobalAdmin = false,
  buttonScheme = "white",
  buttonVariant,
  icon = LuEllipsis,
  size,
  buttonSize,
  buttonClassName,
}) => {
  const handleAction = useCallback(
    (action: EventMenuAction) => {
      onAction?.(action, { event });
    },
    [event, onAction],
  );

  const permissionContext: EventDropdownPermissionContext = useMemo(() => {
    const isOrganizer = isGlobalAdmin || Boolean(event.isUserOrganizer);
    const canEditEvent = isOrganizer || Boolean(event.canEditEvent);
    const canManageMembers = isOrganizer || Boolean(event.canManageMembers);
    const canManageSettings = isOrganizer || Boolean(event.canManageSettings);
    const canModerateChat = isOrganizer || Boolean(event.canModerateChat);

    return {
      isMember: Boolean(event.isEventMember),
      isOrganizer,
      canEditEvent,
      canManageMembers,
      canManageSettings,
      canModerateChat,
      canAccessAnyManagement:
        canEditEvent ||
        canManageMembers ||
        canManageSettings ||
        canModerateChat,
      canDirectJoin: Boolean(event.allowsDirectJoin),
      canRequestParticipation: Boolean(event.isOpenForRegistration),
    };
  }, [event, isGlobalAdmin]);

  const visibleOptions = useMemo(
    () =>
      MENU_OPTIONS.filter((opt) => opt.isVisible(permissionContext)).map(
        (opt) => ({
          value: opt.key,
          label: opt.label,
          description: opt.description,
          icon: opt.icon,
          variant: opt.variant,
          hasBottomDivider: opt.hasBottomDivider,
        }),
      ),
    [permissionContext],
  );

  return (
    <ActionDropdown
      icon={icon}
      iconSize={iconSize}
      ariaLabel="Opções do evento"
      actions={visibleOptions}
      onSelect={(value) => handleAction(value as EventMenuAction)}
      buttonScheme={buttonScheme}
      radius="circle"
      showChevron={false}
      dropdownMaxWidth={326}
      size={size}
      buttonSize={buttonSize}
      buttonVariant={buttonVariant}
      toggleDropdownClassName={buttonClassName}
    />
  );
};

export default AppEventCardDropdown;
