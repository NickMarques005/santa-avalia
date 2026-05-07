import React from "react";
import { PrintableFormTitleDescriptionProps } from "./types";
import "@/shared/styles/components/print/form-print.scss";

export const PrintableFormTitleDescription: React.FC<
  PrintableFormTitleDescriptionProps
> = ({ item }) => {
  return (
    <div className="printable-title-description avoid-break">
      <h3 className="printable-title-description-title">{item.title}</h3>
      {item.description && (
        <p className="printable-title-description-text">{item.description}</p>
      )}
    </div>
  );
};

export default PrintableFormTitleDescription;
PrintableFormTitleDescription.displayName = "PrintableFormTitleDescription";
