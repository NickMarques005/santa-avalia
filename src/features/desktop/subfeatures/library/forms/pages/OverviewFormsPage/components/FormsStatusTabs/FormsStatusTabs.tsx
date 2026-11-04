import React from "react";
import UnderlineFilterGroup from "@/shared/components/filter/UnderlineFilterGroup";
import type { FilterOption } from "@/shared/types/components/filter.types";
import {
  FORM_STATUS_FILTER_LABEL,
  FORM_STATUS_FILTER_VALUES,
  FormStatusFilterValue,
} from "@/features/form/constants/formOverview.constants";
import type { FormStatus } from "@/features/form/types/form.types";

interface FormsStatusTabsProps {
  selected: FormStatusFilterValue;
  onChange: (value: FormStatusFilterValue) => void;
  // Total por status da aba ativa; undefined enquanto carrega (a pílula de contagem some).
  counts?: Record<FormStatus, number>;
}

const FormsStatusTabs: React.FC<FormsStatusTabsProps> = ({ selected, onChange, counts }) => {
  const total = counts ? Object.values(counts).reduce((sum, n) => sum + n, 0) : undefined;

  const options: FilterOption<FormStatusFilterValue>[] = FORM_STATUS_FILTER_VALUES.map((value) => ({
    value,
    label: FORM_STATUS_FILTER_LABEL[value],
    count: value === "all" ? total : counts?.[value],
  }));

  return <UnderlineFilterGroup<FormStatusFilterValue> options={options} selected={selected} onChange={onChange} showCount />;
};

export default FormsStatusTabs;
