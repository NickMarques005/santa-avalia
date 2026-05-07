import BaseTabsBar from "@/shared/components/navigation/tab/BaseTabsBar";
import HorizontalScrollSlider from "@/shared/components/media/slider/HorizontalScrollSlider/HorizontalScrollSlider";
import { buildFormTabOptions } from "@/shared/constants/options/tabs/form-builder/buildFormTab.options";
import { useFormBuilderTabs } from "@/features/form-builder/hooks/navigation/useFormBuilderTabs";

const FormBuilderTabBar = () => {
  const { activeTab, onTabChange } = useFormBuilderTabs();

  return (
    <HorizontalScrollSlider buttonVariant="ghost">
      <BaseTabsBar
        tabs={buildFormTabOptions}
        activeTab={activeTab}
        onTabChange={onTabChange}
        variant="subtle"
      />
    </HorizontalScrollSlider>
  );
};

export default FormBuilderTabBar;
