import React from "react";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import ExternalEvaluatorsSection from "@/features/external-evaluation/components/ExternalEvaluatorsSection";
import type { PresentationResourceExternalEvaluatorSectionProps } from "./types";

// Convites de avaliador externo no mesmo formato das seções vizinhas (sem card próprio dentro do wrapper).
const PresentationResourceExternalEvaluatorSection: React.FC<
  PresentationResourceExternalEvaluatorSectionProps
> = ({ presentationId, locked, id, className }) => (
  <CustomWrapper id={id} fullHeight={false} className={className}>
    <ExternalEvaluatorsSection
      scope={{ kind: "presentation", presentationId }}
      locked={locked}
      appearance="section"
    />
  </CustomWrapper>
);

export default PresentationResourceExternalEvaluatorSection;
