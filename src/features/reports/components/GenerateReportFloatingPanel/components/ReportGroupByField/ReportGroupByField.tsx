import React from "react";
import { LuLayers } from "react-icons/lu";
import CheckboxRow from "@/shared/components/controls/toggle/checkbox/CheckboxRow";

interface ReportGroupByFieldProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
}

// Só os tipos com a lista de vários projetos agrupam; o backend recusa agrupamento nos demais.
const ReportGroupByField: React.FC<ReportGroupByFieldProps> = ({ checked, onChange }) => (
  <CheckboxRow
    id="report-group-by-discipline"
    label="Separar as notas por disciplina"
    description="Uma tabela de notas para cada disciplina. Projeto em mais de uma disciplina aparece em todas."
    checked={checked}
    onChange={() => onChange(!checked)}
    avatarFallbackIcon={LuLayers}
  />
);

export default ReportGroupByField;
