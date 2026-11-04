import React from "react";
import { LuFolderOpen } from "react-icons/lu";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import { useNavigationHelper } from "@/shared/hooks/navigation/helper/useNavigationHelper";
import images from "@/shared/utils/ui/images/images";
import styles from "./CreateReportHero.module.scss";

const CreateReportHero: React.FC = () => {
  const { navigateTo } = useNavigationHelper();

  return (
    <header className={styles.hero}>
      <div className={styles.text}>
        <h1 className={styles.title}>Criar relatório</h1>
        <p className={styles.subtitle}>
          Escolha um evento encerrado e monte o relatório do seu jeito.
        </p>
        <button
          type="button"
          className={styles.pill}
          onClick={() => navigateTo(CompleteDesktopPaths.LIBRARY_REPORTS)}
        >
          <LuFolderOpen size={14} /> Biblioteca de relatórios
        </button>
      </div>
      <img
        src={images.report_images.create_report_banner_illustration}
        alt=""
        aria-hidden="true"
        className={styles.illustration}
      />
    </header>
  );
};

export default CreateReportHero;
