import DesktopTopicHeader from "@/features/desktop/components/DesktopTopicHeader";
import images from "@/shared/utils/ui/images/images";

const MyEvaluationsHeader = () => {
  return (
    <DesktopTopicHeader
      title="Minhas Avaliações"
      description="Acompanhe e gerencie suas avaliações com controle e transparência."
      imageSrc={images.desktop_images.my_evaluations_banner}
      imageAlt="Ilustração de avaliações"
    />
  );
};

export default MyEvaluationsHeader;
