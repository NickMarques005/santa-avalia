import React from "react";
import { LuMapPin, LuX } from "react-icons/lu";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import Button from "@/shared/components/controls/toggle/button/Button";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import images from "@/shared/utils/ui/images/images";
import styles from "./EventStartedPopup.module.scss";

interface EventStartedPopupProps {
  isOpen: boolean;
  eventName: string;
  imageUrl?: string | null;
  locationName?: string | null;
  // "Entrar depois": só dispensa o popup (o evento segue acessível pelo menu e pelo sino).
  onDismiss: () => void;
  // "Participar": dispensa e leva ao evento em andamento.
  onParticipate: () => void;
}

// Popup de "o evento começou" — substitui os toasts de início. Mesmo molde do WelcomeUserPopup (painel com overlay,
// sem fechar clicando fora), com o banner do evento e um fallback quando ele não tem imagem.
const EventStartedPopup: React.FC<EventStartedPopupProps> = ({
  isOpen,
  eventName,
  imageUrl,
  locationName,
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
        <img
          src={images.event_images.icons.event_started_icon}
          alt=""
          aria-hidden="true"
          className={styles.bannerFallbackIcon}
          draggable={false}
        />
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
      <h2 className={styles.title}>{eventName} começou!</h2>
      <p className={styles.message}>
        As portas estão abertas: o evento já está acontecendo. Acompanhe as sessões, participe das avaliações e faça
        parte deste momento da comunidade acadêmica.
      </p>
      {locationName && (
        <span className={styles.location}>
          <LuMapPin size={14} aria-hidden="true" />
          {locationName}
        </span>
      )}
    </div>

    <div className={styles.actions}>
      <Button variant="ghost" scheme="neutral" radius="pill" onClick={onDismiss}>
        Entrar depois
      </Button>
      <Button scheme="action" radius="pill" onClick={onParticipate}>
        Participar
      </Button>
    </div>
  </BaseFloatingPanel>
);

export default EventStartedPopup;
