import React from "react";
import clsx from "clsx";
import { LuCopyPlus, LuLibrary, LuRotateCcw } from "react-icons/lu";
import type { IconType } from "react-icons";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import { useNavigationHelper } from "@/shared/hooks/navigation/helper/useNavigationHelper";
import ReportGenerationResult from "@/features/reports/components/GenerateReportFloatingPanel/components/ReportGenerationResult";
import type { ReportFormatType } from "@/features/reports/types/report.types";
import styles from "./CreateReportSuccess.module.scss";

interface CreateReportSuccessProps {
  reportId: string;
  format: ReportFormatType;
  // Volta ao formulário com a mesma configuração (evento, formato, aparência).
  onGenerateAnother: () => void;
  // Volta à escolha do evento.
  onStartOver: () => void;
}

interface NextOption {
  icon: IconType;
  title: string;
  description: string;
  recommended?: boolean;
  onClick: () => void;
}

// Estado de sucesso da página `/criar`: o acompanhamento do job (carregando,
// erro, pronto + baixar) é o mesmo do painel; embaixo, os próximos passos.
const CreateReportSuccess: React.FC<CreateReportSuccessProps> = ({
  reportId,
  format,
  onGenerateAnother,
  onStartOver,
}) => {
  const { navigateTo } = useNavigationHelper();
  const goToLibrary = () => navigateTo(CompleteDesktopPaths.LIBRARY_REPORTS);

  const options: NextOption[] = [
    {
      icon: LuCopyPlus,
      title: "Gerar outro com essas configurações",
      description: "Mantém evento, formato e aparência; troque só a origem.",
      recommended: true,
      onClick: onGenerateAnother,
    },
    {
      icon: LuRotateCcw,
      title: "Começar do zero",
      description: "Escolha outro evento e configure tudo de novo.",
      onClick: onStartOver,
    },
    {
      icon: LuLibrary,
      title: "Sair para a biblioteca",
      description: "Ver todos os relatórios gerados.",
      onClick: goToLibrary,
    },
  ];

  return (
    <section className={styles.card}>
      <ReportGenerationResult
        reportId={reportId}
        format={format}
        onBack={onGenerateAnother}
        onClose={goToLibrary}
      />

      <div className={styles.next}>
        <h3 className={styles.nextTitle}>E agora?</h3>
        <div className={styles.options}>
          {options.map(({ icon: Icon, title, description, recommended, onClick }) => (
            <button
              key={title}
              type="button"
              className={clsx(styles.option, recommended && styles.recommended)}
              onClick={onClick}
            >
              <span className={styles.optionIcon}>
                <Icon size={18} />
              </span>
              <span className={styles.optionTitle}>
                {title}
                {recommended && <span className={styles.badge}>Recomendado</span>}
              </span>
              <span className={styles.optionDescription}>{description}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CreateReportSuccess;
