import React from "react";
import { LuArrowRight, LuCheck } from "react-icons/lu";
import { FaGoogle } from "react-icons/fa6";
import Button from "@/shared/components/controls/toggle/button/Button";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import styles from "./GoogleFormsImportBanner.module.scss";

interface GoogleFormsImportBannerProps {
  onImport: () => void;
  onLearnMore?: () => void;
  illustrationUrl?: string;
}

const FEATURES = [
  "Importação rápida e segura",
  "Mantém perguntas e lógica",
  "Continue editando no Form Builder",
];

const GoogleFormsImportBanner: React.FC<GoogleFormsImportBannerProps> = ({
  onImport,
  onLearnMore,
  illustrationUrl,
}) => {
  const { isMobileLargeDown } = useResponsive();

  const title = (
    <h3 className={styles.title}>Importe seus formulários do Google Forms</h3>
  );

  return (
    <div className={styles.banner}>
      {isMobileLargeDown ? (
        <header
          className={styles.header}
          style={
            illustrationUrl
              ? ({ "--illustration": `url(${illustrationUrl})` } as React.CSSProperties)
              : undefined
          }
        >
        </header>
      ) : (
        illustrationUrl && (
        <img
          className={styles.illustration}
          src={illustrationUrl}
          alt=""
          aria-hidden="true"
        />
        )
      )}

      <div className={styles.content}>
        {title}
        <p className={styles.description}>
          Traga seus formulários do Google Forms pro Santa Avalia com apenas
          alguns cliques. Preserve suas perguntas, respostas e configuração.
        </p>
        <ul className={styles.featureList}>
          {FEATURES.map((feature) => (
            <li key={feature} className={styles.featureItem}>
              <LuCheck size={13} /> {feature}
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.actions}>
        <Button
          variant="filled"
          scheme="google"
          size="md"
          leftIcon={FaGoogle}
          onClick={onImport}
        >
          Importar do Google Forms
        </Button>
        {onLearnMore && (
          <Button
            variant="outline"
            scheme="google"
            size="md"
            rightIcon={LuArrowRight}
            onClick={onLearnMore}
          >
            Saiba como funciona
          </Button>
        )}
      </div>
    </div>
  );
};

export default GoogleFormsImportBanner;
