import React, { useMemo } from "react";
import PresentationGeneralPanel from "../PresentationGeneralPanel";
import { buildPresentationDetails } from "./helpers/buildPresentationDetails";
import type { PresentationGeneralDetailsPanelProps } from "./types";
import styles from "./PresentationGeneralDetailsPanel.module.scss";

// Descrição + resumo das datas e regras da apresentação.
const PresentationGeneralDetailsPanel: React.FC<PresentationGeneralDetailsPanelProps> = ({ presentation }) => {
  const details = useMemo(() => buildPresentationDetails(presentation), [presentation]);

  return (
    <PresentationGeneralPanel title="Detalhes">
      {presentation.description && <p className={styles.description}>{presentation.description}</p>}
      <dl className={styles.details}>
        {details.map(({ term, value }) => (
          <div key={term} className={styles.row}>
            <dt>{term}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </PresentationGeneralPanel>
  );
};

export default PresentationGeneralDetailsPanel;
