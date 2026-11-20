import React, { useMemo } from "react";
import clsx from "clsx";
import { LuInfo } from "react-icons/lu";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import { buildPresentationDetails, type PresentationDetail } from "./helpers/buildPresentationDetails";
import type { PresentationGeneralDetailsPanelProps } from "./types";
import styles from "./PresentationGeneralDetailsPanel.module.scss";

const DetailGroup: React.FC<{ label: string; rows: PresentationDetail[] }> = ({ label, rows }) => (
  <>
    <div className={styles.metaDivider}>{label}</div>
    {rows.map(({ term, value, empty }) => (
      <div key={term} className={styles.metaRow}>
        <span className={styles.metaLabel}>{term}</span>
        <span className={clsx(styles.metaValue, empty && styles.metaValueEmpty)}>{value}</span>
      </div>
    ))}
  </>
);

// Descrição + datas e regras da apresentação, no formato de linhas de EditBasicInfoSection.
const PresentationGeneralDetailsPanel: React.FC<PresentationGeneralDetailsPanelProps> = ({ presentation }) => {
  const { dates, rules } = useMemo(() => buildPresentationDetails(presentation), [presentation]);

  return (
    <CustomWrapper variant="outlined">
      <ContentSection title="Detalhes" groupIcon={LuInfo} groupIconSize={20}>
        <div className={styles.fieldsList}>
          <div className={styles.fieldRow}>
            <span className={styles.fieldLabel}>Descrição</span>
            {presentation.description ? (
              <p className={styles.fullDescription} tabIndex={0}>
                {presentation.description}
              </p>
            ) : (
              <span className={styles.fieldValueEmpty}>Não informada</span>
            )}
          </div>

          <DetailGroup label="Datas" rows={dates} />
          <DetailGroup label="Regras" rows={rules} />
        </div>
      </ContentSection>
    </CustomWrapper>
  );
};

export default PresentationGeneralDetailsPanel;
