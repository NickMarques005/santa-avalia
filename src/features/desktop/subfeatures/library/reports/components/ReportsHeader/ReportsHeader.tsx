import React from "react";
import DesktopTopicHeader from "@/features/desktop/components/DesktopTopicHeader";

const ReportsHeader: React.FC = () => {
  return (
    <DesktopTopicHeader
      title="Relatórios"
      description="Consulte os relatórios salvos, baixe PDF, CSV ou Excel, compartilhe por link e acesse os detalhes. Novos relatórios são gerados na página de pós-evento."
    />
  );
};

export default ReportsHeader;
