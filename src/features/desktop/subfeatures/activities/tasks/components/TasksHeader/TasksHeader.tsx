import React from "react";
import DesktopTopicHeader from "@/features/desktop/components/DesktopTopicHeader";

const TasksHeader: React.FC = () => (
  <DesktopTopicHeader
    title="Tarefas"
    description="Lista de tarefas atribuídas a você. Use checklists para rastrear passos e marque como concluído."
  />
);

export default TasksHeader;
