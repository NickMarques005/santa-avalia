import React from "react";
import DesktopTopicHeader from "@/features/desktop/components/DesktopTopicHeader";
import images from "@/shared/utils/ui/images/images";

const MyActivitiesHeader: React.FC = () => (
  <DesktopTopicHeader
    title="Minhas Atividades"
    description="Feed de ações relevantes — tarefas, publicações e eventos do sistema que te envolvem."
    imageSrc={images.desktop_images.my_activities_banner}
    imageAlt="Ilustração de atividades"
  />
);

export default MyActivitiesHeader;
