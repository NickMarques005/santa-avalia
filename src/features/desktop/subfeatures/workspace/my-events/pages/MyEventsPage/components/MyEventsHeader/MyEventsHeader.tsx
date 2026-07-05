import DesktopTopicHeader from "@/features/desktop/components/DesktopTopicHeader";
import images from "@/shared/utils/ui/images/images";

const MyEventsHeader = () => {
  return (
    <DesktopTopicHeader
      title="Meus Eventos"
      description="Visualize e gerencie todos os eventos que você criou ou está associado."
      imageSrc={images.desktop_images.my_events_banner}
      imageAlt="Ilustração de eventos"
    />
  );
};

export default MyEventsHeader;
