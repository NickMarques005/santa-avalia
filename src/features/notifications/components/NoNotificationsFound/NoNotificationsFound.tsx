import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import images from "@/shared/utils/ui/images/images";

const NoNotificationsFound = () => {
  return (
    <div
      style={{
        flex: 1,
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <EmptyStateFallback
        illustrationSrc={
          images.state_images.illustrations.large_no_notification
        }
        illustrationAlt="Nenhuma notificação"
        title="Nenhuma notificação"
        description="Você está em dia. Novos avisos e atualizações aparecerão aqui."
        size="large"
        variant="default"
        style={{ gap: 0 }}
      />
    </div>
  );
};

export default NoNotificationsFound;
