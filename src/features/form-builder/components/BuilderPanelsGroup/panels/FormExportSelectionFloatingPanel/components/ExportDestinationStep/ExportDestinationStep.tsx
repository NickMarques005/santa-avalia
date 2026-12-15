import React, { useEffect, useRef, useState } from "react";
import { LuDownload, LuChevronRight } from "react-icons/lu";
import { FaFileExcel, FaFileCsv } from "react-icons/fa6";
import Button from "@/shared/components/controls/toggle/button/Button";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import CardSelectWrapper from "@/shared/components/controls/select/CardSelectWrapper";
import BaseDivider from "@/shared/components/primitives/divider/BaseDivider";
import images from "@/shared/utils/ui/images/images";
import { useFetchFormsForExport } from "@/features/export/hooks/useFetchFormsForExport";
import { useFormsExport, FormExportFormat } from "@/features/export/hooks/useFormsExport";
import { useGoogleFormsAuthentication } from "@/shared/hooks/google/useGoogleFormsAuthentication";
import { GOOGLE_FORMS_BODY_SCOPE } from "@/resources/google/GoogleFormsConfig";
import { exportFormsToGoogleFormsApi } from "@/resources/api/services/forms/googleForms.api";
import { getGoogleFormsExportWarnings } from "@/features/export/helpers/googleFormsExportWarnings.helper";
import type { GoogleFormExportResult } from "@/shared/types/google-forms/google-export.types";
import type { FormWithSections } from "@/shared/types/form-builder/form-builder-import.types";
import styles from "./ExportDestinationStep.module.scss";
import { ExportDestinationStepProps } from "./types";
import clsx from "clsx";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";
import CheckboxRow from "@/shared/components/controls/toggle/checkbox/CheckboxRow";
import GoogleFormsBannerNotice from "@/features/export/components/GoogleFormsBannerNotice";
import { hasPublicBanner } from "@/features/export/helpers/googleFormsHeaderImage.helper";

type Step = "choose" | "warnings" | "results";

// Rodapé compartilhado de destino de exportação
const ExportDestinationStep: React.FC<ExportDestinationStepProps> = ({
  formIds,
  preloadedForms,
  disabled,
  onDone,
}) => {
  const [format, setFormat] = useState<FormExportFormat>("xlsx");
  const [step, setStep] = useState<Step>("choose");
  const [warnings, setWarnings] = useState<string[]>([]);
  const [results, setResults] = useState<GoogleFormExportResult[]>([]);
  const [googleError, setGoogleError] = useState<string | null>(null);
  const [isSendingToGoogle, setIsSendingToGoogle] = useState(false);
  const [hasBanner, setHasBanner] = useState(false);
  const [includeBanner, setIncludeBanner] = useState(true);
  const fetchedFormsRef = useRef<FormWithSections[] | null>(null);

  const { isFetching, fetchFormsData } = useFetchFormsForExport();
  const { exportForms, isExporting: isExportingFile } = useFormsExport();
  const google = useGoogleFormsAuthentication(GOOGLE_FORMS_BODY_SCOPE);

  // Seleção mudou (usuário marcou/desmarcou um form) — invalida o cache de
  // dados buscados e volta pro passo inicial, senão um export ao Google
  // poderia reusar dados de uma seleção anterior.
  const formIdsKey = formIds.join(",");
  useEffect(() => {
    fetchedFormsRef.current = null;
    setStep("choose");
    setGoogleError(null);
  }, [formIdsKey]);

  const hasSelection = preloadedForms ? preloadedForms.length > 0 : formIds.length > 0;

  const ensureFormsData = async (): Promise<FormWithSections[]> => {
    if (preloadedForms) return preloadedForms;
    if (!fetchedFormsRef.current) {
      fetchedFormsRef.current = await fetchFormsData(formIds);
    }
    return fetchedFormsRef.current;
  };

  const handleDownload = async () => {
    const forms = await ensureFormsData();
    await exportForms(forms, format);
    onDone?.();
  };

  const sendToGoogle = async (token: string) => {
    setIsSendingToGoogle(true);
    try {
      const res = await exportFormsToGoogleFormsApi(formIds, token, includeBanner);
      setResults(res);
      setStep("results");
    } catch (err) {
      setGoogleError(err instanceof Error ? err.message : "Falha ao exportar para o Google Forms");
    } finally {
      setIsSendingToGoogle(false);
    }
  };

  const handleStartGoogleExport = async () => {
    setGoogleError(null);
    try {
      const token = google.accessToken ?? (await google.connect());
      const forms = await ensureFormsData();
      setHasBanner(forms.some(hasPublicBanner));
      const formWarnings = forms.flatMap(getGoogleFormsExportWarnings);
      if (formWarnings.length > 0) {
        setWarnings(formWarnings);
        setStep("warnings");
        return;
      }
      await sendToGoogle(token);
    } catch (err) {
      setGoogleError(err instanceof Error ? err.message : "Não foi possível conectar ao Google");
    }
  };

  const handleConfirmWarnings = async () => {
    if (!google.accessToken) return;
    await sendToGoogle(google.accessToken);
  };

  if (step === "warnings") {
    return (
      <ContentSection
        compact
        title="Confirmar simplificações"
        description="Ao exportar para o Google Forms, as simplificações abaixo serão aplicadas:"
      >
        <div className={styles.warningsList}>
          {warnings.map((warning, index) => (
            <div key={index} className={styles.warningsItem}>
              • {warning}
            </div>
          ))}
        </div>
        {hasBanner && (
          <CheckboxRow
            id="export-include-banner"
            label="Incluir banner como imagem no topo"
            description="A API do Google Forms não define o cabeçalho. Desmarque se preferir enviá-lo à mão em Personalizar tema."
            checked={includeBanner}
            onChange={setIncludeBanner}
          />
        )}
        <div className={styles.actions}>
          <Button scheme="neutral" variant="outline" onClick={() => setStep("choose")}>
            Voltar
          </Button>
          <Button
            scheme="primary"
            variant="glass"
            onClick={handleConfirmWarnings}
            loading={isSendingToGoogle}
            loadingText="Enviando..."
          >
            Confirmar e enviar
          </Button>
        </div>
      </ContentSection>
    );
  }

  if (step === "results") {
    return (
      <ContentSection compact title="Exportação concluída">
        <div className={styles.resultsList}>
          {results.map((result) => (
            <div
              key={result.formId}
              className={`${styles.resultItem} ${!result.success ? styles.resultItemError : ""}`}
            >
              <span className={styles.destinationLabel}>{result.title}</span>
              {result.success ? (
                <a href={result.editUri} className={styles.destinationLink} target="_blank" rel="noreferrer">
                  Abrir no Google Forms
                </a>
              ) : (
                <span>{result.error}</span>
              )}
            </div>
          ))}
        </div>
        <GoogleFormsBannerNotice results={results} bannerIncluded={includeBanner} />
        <div className={styles.actions}>
          <Button scheme="neutral" variant="outline" onClick={onDone}>
            Concluir
          </Button>
        </div>
      </ContentSection>
    );
  }

  const isGoogleBusy = google.isAuthenticating || isFetching || isSendingToGoogle;

  return (
    <div className={styles.container}>
      <ContentSection
        compact
        title="Baixar arquivo"
        description="Exporte o formulário no formato ideal para suas necessidades."
      >
        <div className={styles.formatGrid}>
          <CardSelectWrapper
            id="xlsx"
            isSelected={format === "xlsx"}
            onToggle={() => setFormat("xlsx")}
            accentColor="green"
            ariaLabel="Selecionar formato XLSX"
          >
            <div className={styles.formatCard}>
              <div className={styles.formatCardTop}>
                <div className={`${styles.formatIcon} ${styles.formatIconXlsx}`}>
                  <FaFileExcel size={20} />
                </div>
                <div className={styles.formatText}>
                  <span className={styles.formatLabel}>XLSX</span>
                  <span className={styles.formatSublabel}>Planilha do Excel</span>
                </div>
              </div>
              <span className={clsx(styles.recommendedBadge, format === "xlsx" && styles.recommendedXlsxBadgeActive)}>Recomendado</span>
            </div>
          </CardSelectWrapper>

          <CardSelectWrapper
            id="csv"
            isSelected={format === "csv"}
            onToggle={() => setFormat("csv")}
            accentColor="blue"
            ariaLabel="Selecionar formato CSV"
          >
            <div className={styles.formatCard}>
              <div className={styles.formatCardTop}>
                <div className={`${styles.formatIcon} ${styles.formatIconCsv}`}>
                  <FaFileCsv size={20} />
                </div>
                <div className={styles.formatText}>
                  <span className={styles.formatLabel}>CSV</span>
                  <span className={styles.formatSublabel}>Dados tabulares</span>
                </div>
              </div>
            </div>
          </CardSelectWrapper>
        </div>

        <Button
          leftIcon={LuDownload}
          onClick={handleDownload}
          disabled={disabled || !hasSelection}
          loading={isFetching || isExportingFile}
          loadingText="Gerando..."
          width="100%"
          scheme={"neutral"}
          variant={"outline"}
        >
          Baixar {format.toUpperCase()}
        </Button>
      </ContentSection>

      <BaseDivider margin="0" />

      <ContentSection compact title="Outras opções">
        <button
          type="button"
          className={styles.destinationCard}
          onClick={handleStartGoogleExport}
          disabled={disabled || !hasSelection || isGoogleBusy}
        >
          <img
            src={images.form_images.icons.google_forms_logo_icon}
            alt="Google Forms"
            className={styles.destinationIcon}
          />
          <div className={styles.destinationText}>
            <span className={styles.destinationLabel}>Google Forms</span>
            <span className={styles.destinationSublabel}>
              {isGoogleBusy ? "Conectando..." : "Envie este formulário para o Google Forms."}
            </span>
          </div>
          {isGoogleBusy ? (
            <BaseLoader className={styles.destinationLoader} size={18} color="#9ca3af" />
          ) : (
            <LuChevronRight size={18} color="#9ca3af" />
          )}
        </button>
        {googleError && <p className={styles.warningsItem}>{googleError}</p>}
      </ContentSection>
    </div>
  );
};

export default ExportDestinationStep;
