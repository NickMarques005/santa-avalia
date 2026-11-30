import React from "react";
import { LuDownload, LuFileUp } from "react-icons/lu";
import FileDropzone from "@/shared/components/controls/input/FileDropzone";
import FileProgressCard from "@/shared/components/feedback/progress-bar/FileProgressCard";
import FileFormatGuide, { type FileFormatGuideItem } from "@/shared/components/display/guide/FileFormatGuide";
import Button from "@/shared/components/controls/toggle/button/Button";
import InfoMessage from "@/shared/components/feedback/message/InfoMessage";
import HelpButton from "@/features/documentation/components/HelpButton";
import type { ImportResourceKind } from "../../../../constants/importTemplates";

interface ImportFileStepProps {
  kind: ImportResourceKind;
  isReading: boolean;
  pickedFile: { name: string; size: number } | null;
  readProgress: number;
  fileError: string | null;
  hints: FileFormatGuideItem[];
  onFile: (file: File) => void;
  onReset: () => void;
  onDownloadTemplate: () => void;
}

// Escolha do arquivo: área de soltar, card de leitura/erro e o guia do formato
const ImportFileStep: React.FC<ImportFileStepProps> = ({
  kind,
  isReading,
  pickedFile,
  readProgress,
  fileError,
  hints,
  onFile,
  onReset,
  onDownloadTemplate,
}) => (
  <>
    <FileDropzone
      accept=".csv,text/csv"
      disabled={isReading}
      onFiles={([file]) => onFile(file)}
      icon={LuFileUp}
      title="Clique para escolher ou arraste o arquivo CSV"
      dropTitle="Solte o CSV para ler"
      hint="Até 1 MB · No Excel: Arquivo → Salvar como → CSV"
    />

    {pickedFile && (isReading || fileError) && (
      <FileProgressCard
        name={pickedFile.name}
        size={pickedFile.size}
        progress={readProgress}
        status={fileError ? "error" : "loading"}
        message={fileError ? "Não deu para usar" : readProgress >= 100 ? "Lido" : undefined}
        onRemove={onReset}
      />
    )}

    {fileError && (
      <InfoMessage dismissible={false} variant="error" title="Não deu para usar esse arquivo" description={fileError} />
    )}

    <FileFormatGuide
      description={`Use o modelo: a primeira linha é o cabeçalho e ${
        kind === "projects" ? "cada linha é um membro da equipe." : "cada linha é uma disciplina."
      }`}
      items={hints}
      actions={
        <>
          <HelpButton slug="eventos/criacao/importacao-csv" size="sm" variant="ghost" ariaLabel="Ajuda sobre a importação via CSV" />
          <Button size="sm" variant="outline" scheme="neutral" leftIcon={LuDownload} onClick={onDownloadTemplate}>
            Baixar modelo
          </Button>
        </>
      }
    />
  </>
);

export default ImportFileStep;
