import React from "react";
import { PrintableFormImageProps } from "./types";
import "@/shared/styles/components/print/form-print.scss";

// Renderiza item de imagem do formulário
export const PrintableFormImage: React.FC<PrintableFormImageProps> = ({
  item,
}) => {
  if (!item.imageUrl) {
    return null;
  }

  return (
    <div className="printable-image avoid-break">
      {item.title && <h4 className="printable-image-title">{item.title}</h4>}
      {item.description && (
        <p className="printable-image-description">{item.description}</p>
      )}
      <div className="printable-image-wrapper">
        <img
          src={item.imageUrl}
          alt={item.title || ""}
          className="printable-image-img"
        />
      </div>
      {item.caption && (
        <p className="printable-image-caption">{item.caption}</p>
      )}
    </div>
  );
};

export default PrintableFormImage;
PrintableFormImage.displayName = "PrintableFormImage";
