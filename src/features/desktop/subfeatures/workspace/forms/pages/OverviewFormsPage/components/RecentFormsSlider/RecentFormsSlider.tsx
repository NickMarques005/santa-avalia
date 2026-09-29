import React from "react";
import CustomAnimatedSlider from "@/shared/components/media/slider/CustomAnimatedSlider/CustomAnimatedSlider";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel/ConfirmationFloatingPanel";
import { RecentFormItemData } from "@/features/form/types/form.item.types";
import RecentFormMiniCard from "../RecentFormMiniCard";
import { useRecentFormActions } from "../../hooks/useRecentFormActions";

interface RecentFormsSliderProps {
  items: RecentFormItemData[];
  onOpen?: (item: RecentFormItemData) => void;
}

// Sem `loading`/empty state próprios: a seção inteira some da página quando
// vazia (ver OverviewFormsPage.tsx), então este componente só renderiza
// depois de já haver itens confirmados.
const RecentFormsSlider: React.FC<RecentFormsSliderProps> = ({
  items,
  onOpen,
}) => {
  const { isOwnedByCurrentUser, selectAction, confirmationProps } = useRecentFormActions();

  return (
    <>
      <CustomAnimatedSlider<RecentFormItemData>
        items={items}
        itemWidth={260}
        gap={16}
        showArrows
        theme={"light"}
        renderItem={(item) => (
          <RecentFormMiniCard
            item={item}
            isOwner={isOwnedByCurrentUser(item)}
            onOpen={onOpen}
            onSelectAction={selectAction}
          />
        )}
      />
      <ConfirmationFloatingPanel {...confirmationProps} />
    </>
  );
};

export default RecentFormsSlider;
