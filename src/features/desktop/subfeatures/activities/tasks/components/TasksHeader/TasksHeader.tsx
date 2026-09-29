import React from "react";
import DesktopTopicHeader from "@/features/desktop/components/DesktopTopicHeader";
import images from "@/shared/utils/ui/images/images";

const TasksHeader: React.FC = () => (
  <DesktopTopicHeader
    title="Tarefas"
    description="Lista de tarefas atribuídas a você. Use checklists para rastrear passos e marque como concluído."
    imageSrc={images.desktop_images.tasks_banner}
    imageAlt="Ilustração de tarefas"
  />
);

export default TasksHeader;
