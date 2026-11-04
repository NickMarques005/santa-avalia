import React from "react";
import { LuLayers } from "react-icons/lu";
import CheckboxRow from "@/shared/components/controls/toggle/checkbox/CheckboxRow";

interface ReportGroupByFieldProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
}

// Só event/comparative têm ranking de vários projetos; o backend recusa agrupamento nos demais (D7.6).
const ReportGroupByField: React.FC<ReportGroupByFieldProps> = ({ checked, onChange }) => (
  <CheckboxRow
    id="report-group-by-discipline"
    label="Separar o ranking por disciplina"
    description="Uma tabela de ranking para cada disciplina. Projeto em mais de uma disciplina aparece em todas."
    checked={checked}
    onChange={() => onChange(!checked)}
    avatarFallbackIcon={LuLayers}
  />
);

export default ReportGroupByField;
