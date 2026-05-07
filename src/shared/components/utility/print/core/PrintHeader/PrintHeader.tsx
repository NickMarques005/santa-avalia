import React from "react";
import { PrintHeaderProps } from "./types";

// Header genérico para documentos imprimíveis
const PrintHeader: React.FC<PrintHeaderProps> = ({
  title,
  subtitle,
  bannerUrl,
  imageUrl,
  className = "",
}) => {
  return (
    <header className={`print-header ${className}`.trim()}>
      {/* Banner (se existir) */}
      {bannerUrl && (
        <div className="print-header-banner">
          <img src={bannerUrl} alt="" className="print-header-banner-image" />
        </div>
      )}

      {/* Container de conteúdo */}
      <div className="print-header-content">
        {/* Imagem de referência (se existir) */}
        {imageUrl && (
          <div className="print-header-image">
            <img src={imageUrl} alt="" className="print-header-image-img" />
          </div>
        )}

        {/* Textos */}
        <div className="print-header-text">
          <h1 className="print-header-title">{title}</h1>
          {subtitle && <p className="print-header-subtitle">{subtitle}</p>}
        </div>
      </div>
    </header>
  );
};

export default PrintHeader;
PrintHeader.displayName = "PrintHeader";
