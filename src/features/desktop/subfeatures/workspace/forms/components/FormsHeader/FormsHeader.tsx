import DesktopTopicHeader from "@/features/desktop/components/DesktopTopicHeader";
import images from "@/shared/utils/ui/images/images";

const FormsHeader = () => {
  return (
    <DesktopTopicHeader
      title="Formulários"
      description="Visualize, acompanhe e gerencie os formulários do seu app em um só lugar."
      imageSrc={images.desktop_images.my_forms_banner}
      imageAlt="Ilustração de formulários"
    />
  );
};

export default FormsHeader;
