

export const useSimpleExportEvaluation = () => {

    const handleExportEvaluations = () => {
        console.log("Exportar avaliações!");
    }

    const handleToggleExport = () => {
        handleExportEvaluations();
    }

    return {
        handleToggleExport
    }
}