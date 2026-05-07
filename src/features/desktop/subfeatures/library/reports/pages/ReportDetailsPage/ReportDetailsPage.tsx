import React from "react";
import { useParams } from "react-router-dom";

const ReportDetailsPage: React.FC = () => {
  const { reportId } = useParams();
  return (
    <div>
      <h2>Detalhe do relatório</h2>
      <p>ID: {reportId}</p>
      <p>
        Substitua por preview PDF / metadados / ações (reprocessar, exportar,
        salvar no hub)
      </p>
    </div>
  );
};

export default ReportDetailsPage;
