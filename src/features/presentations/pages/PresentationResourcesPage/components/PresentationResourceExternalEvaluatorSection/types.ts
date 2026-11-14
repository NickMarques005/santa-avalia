export interface PresentationResourceExternalEvaluatorSectionProps {
  presentationId: string;
  // Apresentação encerrada: só consulta.
  locked: boolean;
  // Âncora para o resumo de requisitos rolar até a seção.
  id?: string;
  className?: string;
}
