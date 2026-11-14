import React from "react";
import InfoMessage from "@/shared/components/feedback/message/InfoMessage";
import { usePresentationGradesNotice } from "./hooks/usePresentationGradesNotice";

// Aviso no grupo de avaliação quando o formulário é usado em apresentações (nota máxima/média podem vir de lá).
const PresentationGradesNotice: React.FC = () => {
  const notice = usePresentationGradesNotice();
  if (!notice) return null;
  return <InfoMessage dismissible={false} variant={notice.variant} title={notice.title} description={notice.description} compact />;
};

export default PresentationGradesNotice;
