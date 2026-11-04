import React from "react";
import DesktopTopicHeader from "@/features/desktop/components/DesktopTopicHeader";
import images from "@/shared/utils/ui/images/images";

const ReportsHeader: React.FC = () => {
  return (
    <DesktopTopicHeader
      title="Relatórios"
      description="Consulte os relatórios salvos, baixe PDF, CSV ou Excel, compartilhe por link e acesse os detalhes."
      imageSrc={images.desktop_images.reports_banner}
    />
  );
};

export default ReportsHeader;
