import { NotificationData } from "@/features/notifications/types/notification.types";
import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import { StatusBadgeTone } from "@/shared/components/primitives/badge/StatusBadge";
import type { IconType } from "react-icons";

export interface NotificationTypeProps {
  icon: IconType;
}

export interface NotificationCardActionButton {
  label: string;
  onClick: () => void;
  loading?: boolean;
  disabled?: boolean;
}

export interface NotificationCardStatusBadge {
  label: string;
  tone?: StatusBadgeTone;
}

export interface NotificationCardProps {
  notification: NotificationData;
  isLastItem?: boolean;
  onMarkAsRead: (id: string) => void;
  // Chamado depois de navegar com sucesso a partir do clique no card (ex.:
  // fechar o popover de notificações).
  onNavigate?: () => void;
  // Botões de ação (ex.: aceitar/recusar convite) — a lógica de cada
  // funcionalidade é resolvida fora do card, nunca dentro dele.
  primaryAction?: NotificationCardActionButton;
  secondaryAction?: NotificationCardActionButton;
  // Dropdown de ações auxiliares — opções e tratamento definidos por quem
  // renderiza o card.
  dropdownOptions?: ActionDropdownOption<string>[];
  onDropdownOptionClick?: (value: string) => void;
  // Rótulo de estado terminal (ex.: convite já aceito/recusado/cancelado) —
  // substitui botões/dropdown quando presente.
  statusBadge?: NotificationCardStatusBadge;
}
