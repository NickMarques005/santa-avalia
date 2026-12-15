import React from "react";
import { LuDownload } from "react-icons/lu";
import Button from "@/shared/components/controls/toggle/button/Button";
import { downloadGoogleFormsHeaderImage } from "@/features/export/helpers/googleFormsHeaderImage.helper";
import type { GoogleFormExportResult } from "@/shared/types/google-forms/google-export.types";
import styles from "./GoogleFormsBannerNotice.module.scss";

interface GoogleFormsBannerNoticeProps {
  results: GoogleFormExportResult[];
  bannerIncluded: boolean;
}

// A API do Google Forms não deixa definir a imagem de cabeçalho — o aviso
// explica o passo manual e oferece o banner já em 1600×400.
const GoogleFormsBannerNotice: React.FC<GoogleFormsBannerNoticeProps> = ({ results, bannerIncluded }) => {
  const withBanner = results.filter((result) => result.success && result.bannerUrl);
  if (withBanner.length === 0) return null;

  return (
    <div className={styles.notice}>
      <p className={styles.text}>
        {bannerIncluded ? "O banner foi incluído como imagem no topo. " : ""}
        Para usá-lo como cabeçalho do Google Forms, abra <strong>Personalizar tema → Cabeçalho</strong> e envie a imagem.
      </p>
      <div className={styles.downloads}>
        {withBanner.map((result) => (
          <Button
            key={result.formId}
            size="sm"
            scheme="neutral"
            variant="outline"
            leftIcon={LuDownload}
            onClick={() => downloadGoogleFormsHeaderImage(result.bannerUrl!, result.title)}
          >
            {withBanner.length > 1 ? `Banner · ${result.title}` : "Baixar banner (1600×400)"}
          </Button>
        ))}
      </div>
    </div>
  );
};

export default GoogleFormsBannerNotice;
