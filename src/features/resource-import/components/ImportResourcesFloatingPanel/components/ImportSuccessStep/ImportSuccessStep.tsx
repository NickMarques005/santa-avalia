import React from "react";
import { LuCircleX, LuFilePlus2, LuFileX2 } from "react-icons/lu";
import images from "@/shared/utils/ui/images/images";
import { countResources, type ImportCopy } from "../../../../constants/importCopy";
import styles from "./ImportSuccessStep.module.scss";

const MAX_NAMES = 3;

interface ImportSuccessStepProps {
  copy: ImportCopy;
  createdCount: number;
  createdDisciplines: string[];
  // Recusados pelo servidor na hora de criar
  refusedCount: number;
  // Linhas que ficaram de fora (erro no arquivo ou recusa do servidor)
  errorLineCount: number;
}

// "A, B, C e mais 2"
const summarizeNames = (names: string[]) =>
  names.length <= MAX_NAMES
    ? names.join(", ")
    : `${names.slice(0, MAX_NAMES).join(", ")} e mais ${names.length - MAX_NAMES}`;

// Resultado da importação: ilustração, quantidade criada e um resumo do que ficou de fora
const ImportSuccessStep: React.FC<ImportSuccessStepProps> = ({
  copy,
  createdCount,
  createdDisciplines,
  refusedCount,
  errorLineCount,
}) => {
  const isSingle = createdCount === 1;
  const title =
    createdCount === 0
      ? copy.none
      : `${countResources(createdCount, copy)} ${isSingle ? copy.created.one : copy.created.many}`;
  const description =
    createdCount === 0
      ? "Nenhuma linha pôde ser importada. Baixe as linhas com erro, corrija e tente de novo."
      : `${isSingle ? copy.listed.one : copy.listed.many} na lista de ${copy.many}.`;

  const summary = [
    createdDisciplines.length > 0 && {
      key: "disciplines",
      icon: LuFilePlus2,
      tone: styles.neutral,
      text: `${createdDisciplines.length} ${createdDisciplines.length === 1 ? "disciplina nova criada" : "disciplinas novas criadas"}: ${summarizeNames(createdDisciplines)}`,
    },
    refusedCount > 0 && {
      key: "refused",
      icon: LuCircleX,
      tone: styles.error,
      text: `${countResources(refusedCount, copy)} ${refusedCount === 1 ? copy.refuse.one : copy.refuse.many} pelo servidor`,
    },
    errorLineCount > 0 && {
      key: "lines",
      icon: LuFileX2,
      tone: styles.error,
      text: `${errorLineCount} ${errorLineCount === 1 ? "linha com erro ficou" : "linhas com erro ficaram"} de fora`,
    },
  ].filter(Boolean) as { key: string; icon: typeof LuCircleX; tone: string; text: string }[];

  return (
    <div className={styles.success} role="status" aria-live="polite" aria-atomic="true">
      <img
        className={styles.illustration}
        src={images.state_images.illustrations.drop_files_success}
        alt=""
        aria-hidden="true"
        draggable={false}
      />

      <div className={styles.text}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
      </div>

      {summary.length > 0 && (
        <ul className={styles.summary}>
          {summary.map(({ key, icon: Icon, tone, text }) => (
            <li key={key} className={tone}>
              <Icon aria-hidden />
              <span>{text}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ImportSuccessStep;
