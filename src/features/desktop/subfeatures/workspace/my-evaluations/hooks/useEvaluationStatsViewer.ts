export const useEvaluationStatsViewer = () => {
  const handleViewStats = () => {
    // abrir painel ou modal com estatísticas
    console.log("Abrir estatísticas de avaliações");
  };

  const handleOpenStatsViewer = () => {
    handleViewStats();
  }

  return {
    handleOpenStatsViewer
  };
};
