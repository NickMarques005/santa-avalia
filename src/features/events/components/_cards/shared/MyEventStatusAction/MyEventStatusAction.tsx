import React from "react";
import { Link } from "react-router-dom";
import { LuChartNoAxesColumn, LuEye, LuRadio } from "react-icons/lu";
import type { MyEventItem } from "@/features/events/types/event.item.types";
import { isEventFinished } from "@/features/events/types/event.structure.types";
import {
  getEventLivePath,
  getEventViewPath,
} from "@/shared/constants/paths/app/event/eventPaths";

interface MyEventStatusActionProps {
  event: Pick<MyEventItem, "id" | "status">;
  className?: string;
  iconSize?: number;
}

// Ação de um evento publicado nos cards "Meus eventos", conforme a fase:
// em andamento → página ao vivo; encerrado/concluído → pós-evento (a rota ao vivo
// troca sozinha pela página de pós-evento); demais (agendado/cancelado) → visualização.
const getAction = (status: MyEventItem["status"], id: string) => {
  if (status === "in_progress")
    return { to: getEventLivePath(id), icon: LuRadio, label: "Ir para o evento em andamento" };
  if (isEventFinished(status))
    return { to: getEventLivePath(id), icon: LuChartNoAxesColumn, label: "Ver pós-evento" };
  return { to: getEventViewPath(id), icon: LuEye, label: "Visualizar evento" };
};

const MyEventStatusAction: React.FC<MyEventStatusActionProps> = ({
  event,
  className,
  iconSize = 18,
}) => {
  if (!event.id) return null;
  const { to, icon: Icon, label } = getAction(event.status, event.id);

  return (
    <Link
      to={to}
      className={className}
      aria-label={label}
      title={label}
      style={{ textDecoration: "none" }}
    >
      <Icon size={iconSize} color="currentColor" />
    </Link>
  );
};

export default MyEventStatusAction;
