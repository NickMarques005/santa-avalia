import React, { useMemo } from "react";
import clsx from "clsx";
import type { IconType } from "react-icons";
import {
  LuArrowRight,
  LuBriefcaseBusiness,
  LuChevronRight,
  LuClipboardCheck,
  LuInfo,
  LuShieldCheck,
  LuUser,
  LuX,
} from "react-icons/lu";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import Button from "@/shared/components/controls/toggle/button/Button";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import { ROLE_LABELS, type AppRoles, type UserRole } from "@/shared/types/auth/userRole.types";
import { getUnlockedFeatureSlides } from "../WelcomeUserPopup/constants/slides.config";
import styles from "./RoleChangedPopup.module.scss";

interface RoleChangedPopupProps {
  isOpen: boolean;
  previousRole?: UserRole;
  newRole: UserRole;
  onDismiss: () => void;
  /** Abre a área de uma funcionalidade liberada (fecha o popup como visto). */
  onNavigate: (to: string) => void;
}

const ROLE_ICONS: Record<AppRoles, IconType> = {
  administrador: LuShieldCheck,
  gerente: LuBriefcaseBusiness,
  avaliador: LuClipboardCheck,
};

const roleLabel = (role?: UserRole) => (role ? ROLE_LABELS[role] : "Sem cargo");
const roleIcon = (role?: UserRole) => (role ? ROLE_ICONS[role] : LuUser);

// Sem ilustração: a peça central é a transição de cargo (antes → agora) + o que foi liberado.
const RoleChangedPopup: React.FC<RoleChangedPopupProps> = ({ isOpen, previousRole, newRole, onDismiss, onNavigate }) => {
  const unlocked = useMemo(
    () => getUnlockedFeatureSlides(previousRole ?? null, newRole),
    [previousRole, newRole],
  );
  const PreviousIcon = roleIcon(previousRole);
  const NewIcon = roleIcon(newRole);

  return (
    <BaseFloatingPanel
      isOpen={isOpen}
      onClose={onDismiss}
      size="xs"
      hasOverlay
      overlayDismissible={false}
      contentClassName={clsx(styles.panel, newRole && styles[`tone-${newRole}`])}
    >
      <IconToggleButton
        icon={LuX}
        iconSize={18}
        ariaLabel="Fechar aviso"
        onClick={onDismiss}
        variant="ghost"
        scheme="neutral"
        size="sm"
        radius="circle"
        className={styles.closeButton}
      />

      <div className={styles.stage}>
        <div className={clsx(styles.role, styles.rolePrevious)}>
          <span className={styles.roleIcon}>
            <PreviousIcon size={18} aria-hidden="true" />
          </span>
          <span className={styles.roleName}>{roleLabel(previousRole)}</span>
        </div>
        <span className={styles.arrow} aria-hidden="true">
          <LuArrowRight size={16} />
        </span>
        <div className={clsx(styles.role, styles.roleNext)}>
          <span className={styles.roleIcon}>
            <NewIcon size={20} aria-hidden="true" />
          </span>
          <span className={styles.roleName}>{roleLabel(newRole)}</span>
        </div>
      </div>

      <div className={styles.body}>
        <h2 className={styles.title}>
          Você agora é <span className={styles.highlight}>{roleLabel(newRole)}</span>
        </h2>
        <p className={styles.message}>
          Um administrador atualizou o seu cargo no Santa Avalia.
          {unlocked.length > 0 ? " Veja o que ficou disponível para você:" : ""}
        </p>
      </div>

      {unlocked.length > 0 ? (
        <ul className={styles.unlocked}>
          {unlocked.map((slide) => {
            const feature = slide.features[0];
            const content = (
              <>
                <span className={styles.featureIcon} style={{ background: feature?.iconBg }} aria-hidden="true">
                  {feature && <img src={feature.image} alt="" draggable={false} />}
                </span>
                <span className={styles.featureText}>
                  <span className={styles.featureTitle}>{slide.title}</span>
                  <span className={styles.featureList}>{slide.features.map((f) => f.title).join(" · ")}</span>
                </span>
                {slide.cta && <LuChevronRight size={18} className={styles.featureChevron} aria-hidden="true" />}
              </>
            );
            const cta = slide.cta;
            return (
              <li key={slide.key}>
                {cta ? (
                  <button
                    type="button"
                    className={styles.feature}
                    onClick={() => onNavigate(cta.to)}
                    aria-label={`${slide.title}: ${cta.label}`}
                  >
                    {content}
                  </button>
                ) : (
                  <div className={styles.feature}>{content}</div>
                )}
              </li>
            );
          })}
        </ul>
      ) : (
        <div className={styles.note}>
          <LuInfo size={18} aria-hidden="true" />
          <span>
            Algumas áreas podem ter deixado de aparecer para você. Se achar que é um engano, fale com o administrador.
          </span>
        </div>
      )}

      <div className={styles.actions}>
        <Button scheme="action" radius="pill" width="100%" onClick={onDismiss}>
          Entendi
        </Button>
      </div>
    </BaseFloatingPanel>
  );
};

export default RoleChangedPopup;
