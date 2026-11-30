import React from "react";
import clsx from "clsx";
import { FaUser } from "react-icons/fa";
import { LuRotateCw, LuX } from "react-icons/lu";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import AvatarWrap from "@/shared/components/primitives/avatar/AvatarWrap";
import images from "@/shared/utils/ui/images/images";
import type { AvatarGroupMember } from "@/shared/types/components/avatar.types";
import type { FormSessionSaveState } from "@/features/form-builder/hooks/useOpenFormSession";
import styles from "./FormSessionPill.module.scss";

interface FormSessionPillProps {
  title: string;
  statusLabel: string;
  saveState: FormSessionSaveState;
  people: { label: string; members: AvatarGroupMember[] };
  onOpen: () => void;
  /** Ausente = sem botão fechar (ex.: salvamento pendente). */
  onClose?: () => void;
  /** Presente só quando o salvamento falhou. */
  onRetry?: () => void;
}

const AVATAR_SIZE = 24;
const { generic_form_icon } = images.form_images.illustrations;

/**
 * Pill do form aberto — só apresentação; regra em useOpenFormSession, arraste no DraggableFloating.
 * O card inteiro volta pro form (botão que cobre tudo); X e ações ficam por cima dele, como irmãos.
 */
const FormSessionPill: React.FC<FormSessionPillProps> = ({
  title,
  statusLabel,
  saveState,
  people,
  onOpen,
  onClose,
  onRetry,
}) => {
  const displayTitle = title || "Formulário sem título";
  const [single] = people.members;

  return (
    <div className={clsx(styles.pill, styles[saveState])} role="status">
      <button
        type="button"
        className={styles.openArea}
        onClick={onOpen}
        aria-label={`Voltar ao formulário: ${displayTitle}`}
        title="Voltar ao formulário"
      />

      <img className={styles.formIcon} src={generic_form_icon} alt="" aria-hidden />

      <div className={styles.content}>
        <div className={styles.texts}>
          <h2 className={styles.title}>{displayTitle}</h2>
          <span className={styles.status}>{statusLabel}</span>
        </div>

        <div className={styles.footer}>
          <div className={styles.actions}>
            {onRetry && (
              <IconToggleButton
                icon={LuRotateCw}
                ariaLabel="Tentar salvar de novo"
                scheme="danger"
                variant="filled"
                size="xs"
                iconSize={16}
                onClick={onRetry}
              />
            )}
          </div>

          {people.members.length > 0 && (
            <div className={styles.people}>
              <span className={styles.peopleLabel}>{people.label}</span>
              {people.members.length === 1 ? (
                <AvatarWrap
                  src={single.avatar}
                  alt={single.name}
                  icon={FaUser}
                  size={AVATAR_SIZE}
                  shape="circle"
                  scheme="primary"
                />
              ) : (
                <AvatarGroup
                  members={people.members}
                  maxVisible={4}
                  size={AVATAR_SIZE}
                  hasLabel={false}
                  scheme="light"
                />
              )}
            </div>
          )}
        </div>

      </div>

      {onClose && (
        <IconToggleButton
          className={styles.close}
          icon={LuX}
          ariaLabel="Fechar formulário"
          scheme="primary"
          variant="glass"
          size="xxs"
          onClick={onClose}
        />
      )}
    </div>
  );
};

export default FormSessionPill;
