import React from "react";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import images from "@/shared/utils/ui/images/images";
import styles from "./PrivateProfileNotice.module.scss";

const PrivateProfileNotice: React.FC = () => (
  <EmptyStateFallback
    title="Este perfil é privado"
    description="Esta pessoa optou por manter as informações do perfil privadas. Eventos e atividades não estão disponíveis para visualização."
    illustrationSrc={
      images.main_images.illustration.profile_private_illustration
    }
    illustrationAlt="Perfil privado"
    size="medium"
    centered
    showCircularBackground
    circularBackgroundClassName={styles.customCircularBackground}
    role="status"
  />
);

export default PrivateProfileNotice;
