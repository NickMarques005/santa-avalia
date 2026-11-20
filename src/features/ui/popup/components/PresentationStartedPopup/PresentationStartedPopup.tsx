import React from "react";
import { LuX } from "react-icons/lu";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import Button from "@/shared/components/controls/toggle/button/Button";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import images from "@/shared/utils/ui/images/images";
// Mesmo visual do "evento começou": os dois popups compartilham o estilo.
import styles from "../EventStartedPopup/EventStartedPopup.module.scss";

interface PresentationStartedPopupProps {
  isOpen: boolean;
  presentationName: string;
  imageUrl?: string | null;
  // "Entrar depois": só dispensa (a apresentação segue acessível pelo sino e por Minhas apresentações).
  onDismiss: () => void;
  // "Acompanhar": dispensa e leva à apresentação.
  onParticipate: () => void;
}

const fallbackIcon = images.presentation_images.icons.presentation_started_icon;

const PresentationStartedPopup: React.FC<PresentationStartedPopupProps> = ({
  isOpen,
  presentationName,
  imageUrl,
  onDismiss,
  onParticipate,
}) => (
  <BaseFloatingPanel
    isOpen={isOpen}
    onClose={onDismiss}
    size="xs"
    hasOverlay
    overlayDismissible={false}
    contentClassName={styles.panel}
  >
    <div className={styles.banner}>
      {imageUrl ? (
        <img src={imageUrl} alt="" aria-hidden="true" className={styles.bannerImage} />
      ) : (
        fallbackIcon && (
          <img
            src={fallbackIcon}
            alt=""
            aria-hidden="true"
            className={styles.bannerFallbackIcon}
            draggable={false}
          />
        )
      )}
      <div className={styles.bannerOverlay} aria-hidden="true" />
      <IconToggleButton
        icon={LuX}
        iconSize={18}
        ariaLabel="Fechar aviso"
        onClick={onDismiss}
        variant="glass"
        scheme="white"
        size="sm"
        radius="circle"
        className={styles.closeButton}
      />
    </div>

    <div className={styles.body}>
      <h2 className={styles.title}>{presentationName} começou!</h2>
      <p className={styles.message}>
        A apresentação já está acontecendo. Acompanhe os projetos, avalie quando chegar a sua vez e faça parte deste
        momento.
      </p>
    </div>

    <div className={styles.actions}>
      <Button variant="ghost" scheme="neutral" radius="pill" onClick={onDismiss}>
        Entrar depois
      </Button>
      <Button scheme="action" radius="pill" onClick={onParticipate}>
        Acompanhar
      </Button>
    </div>
  </BaseFloatingPanel>
);

export default PresentationStartedPopup;
