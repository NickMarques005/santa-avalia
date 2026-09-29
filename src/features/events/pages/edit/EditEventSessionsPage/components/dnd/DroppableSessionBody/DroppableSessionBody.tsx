import React from "react";
import clsx from "clsx";
import { useDroppable } from "@dnd-kit/core";
import { buildSessionDropId } from "@/features/events/helpers/session/sessionsDnd.helpers";
import bodyStyles from "../../SessionColumn/SessionColumn.module.scss";

export interface DroppableSessionBodyProps {
  sessionId: string;
  children: React.ReactNode;
}

// bodyWrapper injetado no SessionColumn em modo board — SessionColumn em si
// não conhece dnd-kit
const DroppableSessionBody: React.FC<DroppableSessionBodyProps> = ({
  sessionId,
  children,
}) => {
  const { setNodeRef, isOver } = useDroppable({ id: buildSessionDropId(sessionId) });

  return (
    <div
      ref={setNodeRef}
      className={clsx(bodyStyles.body, isOver && bodyStyles.isOver)}
    >
      {children}
    </div>
  );
};

export default DroppableSessionBody;
