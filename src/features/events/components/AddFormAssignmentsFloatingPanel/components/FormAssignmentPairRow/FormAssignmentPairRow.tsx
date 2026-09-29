import React from "react";
import { LuLink, LuSettings2, LuX } from "react-icons/lu";
import Button from "@/shared/components/controls/toggle/button/Button";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import NameWithTooltip from "@/shared/components/display/tooltip/NameWithTooltip";
import styles from "./FormAssignmentPairRow.module.scss";
import { FormAssignmentPairRowProps } from "./types";

// Linha de par projeto×formulário pendente em AddFormAssignmentsFloatingPanel
// — título "Vínculo Form × Projeto N" é só uma legenda local pra localizar o
// par na lista (N = posição, não se repete/persiste em lugar nenhum).
const FormAssignmentPairRow: React.FC<FormAssignmentPairRowProps> = ({
  index,
  projectName,
  formTitle,
  onConfigure,
  onRemove,
}) => {
  return (
    <div className={styles.row}>
      <div className={styles.iconWrap}>
        <LuLink size={16} />
      </div>

      <div className={styles.content}>
        <span className={styles.title}>Vínculo Form × Projeto {index + 1}</span>
        <div className={styles.subtitleRow}>
          <NameWithTooltip
            text={projectName}
            className={styles.subtitle}
            fontSize="0.75rem"
          />
          <span className={styles.dot} />
          <NameWithTooltip
            text={formTitle}
            className={styles.subtitle}
            fontSize="0.75rem"
          />
        </div>
      </div>

      <div className={styles.actions}>
        <Button
          variant="ghost"
          scheme="neutral"
          size="xs"
          leftIcon={LuSettings2}
          onClick={onConfigure}
        >
          Configurar
        </Button>
        <IconToggleButton
          icon={LuX}
          ariaLabel={`Remover par ${projectName} × ${formTitle}`}
          variant="ghost"
          scheme="neutral"
          size="xs"
          radius="circle"
          onClick={onRemove}
        />
      </div>
    </div>
  );
};

export default FormAssignmentPairRow;
