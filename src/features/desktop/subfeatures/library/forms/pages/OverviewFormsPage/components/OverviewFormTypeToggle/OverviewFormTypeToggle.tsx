import React from "react";
import NavigationCardToggleGroup from "@/shared/components/navigation/nav-bar/NavigationCardToggleGroup/NavigationCardToggleGroup";
import type { NavigationCardOption } from "@/shared/types/components/navigation-card.types";
import { FORMS_TAB_LABEL, FORMS_TAB_TYPES, FormsTabType } from "@/features/form/constants/formOverview.constants";
import type { MyFormsCounts } from "@/features/form/types/form.item.types";
import images from "@/shared/utils/ui/images/images";

interface OverviewFormTypeToggleProps {
  selected: FormsTabType;
  onNavigate: (tab: FormsTabType) => void;
  counts?: MyFormsCounts;
}

const tabCards: Record<FormsTabType, Omit<NavigationCardOption<FormsTabType>, "value" | "label">> = {
  public: { color: "#e75656", illustration: images.forms_images.forms_page_public_card_illustration },
  mine: { color: "#e75656", illustration: images.forms_images.forms_page_individual_card_illustration },
  project: { color: "#e75656", illustration: images.forms_images.forms_page_project_card_illustration },
};

// "Meus" do back inclui os de evento; a aba Meus são só os avulsos (`individual`).
const countByTab = (counts: MyFormsCounts): Record<FormsTabType, number> => ({
  public: counts.public,
  mine: counts.individual,
  project: counts.project,
});

const OverviewFormTypeToggle: React.FC<OverviewFormTypeToggleProps> = ({ selected, onNavigate, counts }) => {
  const options: NavigationCardOption<FormsTabType>[] = FORMS_TAB_TYPES.map((value) => ({
    value,
    label: FORMS_TAB_LABEL[value],
    count: counts ? countByTab(counts)[value] : undefined,
    ...tabCards[value],
  }));

  return (
    <NavigationCardToggleGroup<FormsTabType>
      options={options}
      activeTab={selected}
      onNavigate={onNavigate}
      size="compact"
      ariaLabel="Navegação de formulários"
    />
  );
};

export default OverviewFormTypeToggle;
