import React from "react";
import { FaRegFileAlt, FaUser } from "react-icons/fa";
import {
  LuCircleCheck,
  LuDoorOpen,
  LuExternalLink,
  LuLink2Off,
  LuRefreshCw,
  LuTriangleAlert,
  LuUserCheck,
  LuUserX,
} from "react-icons/lu";
import BasePopover from "@/shared/components/overlay/popover/BasePopover";
import AvatarWrap from "@/shared/components/primitives/avatar/AvatarWrap";
import Button from "@/shared/components/controls/toggle/button/Button";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import { CompleteFormBuilderPaths } from "@/shared/constants/paths/app/form-builder/formBuilderPaths";
import { formatCount } from "@/shared/utils/string/pluralize";
import EventResourceStatusBadge from "@/features/events/components/EventResourceStatusBadge";
import { formThemeHex } from "@/features/presentations/helpers/formThemeTone";
import type { PresentationProjectForm } from "@/features/presentations/types/presentation.types";
import { resolveOutdatedHint, type FormEvaluatorsView } from "../../helpers";
import styles from "./PresentationProjectFormPopover.module.scss";

interface PresentationProjectFormPopoverProps {
  isOpen: boolean;
  onClose: () => void;
  triggerRef: React.RefObject<HTMLElement | null>;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  form: PresentationProjectForm;
  projectName: string;
  /** Em quantos projetos da apresentação esta cópia está (a cópia é compartilhada). */
  usageCount: number;
  evaluatorsView: FormEvaluatorsView;
  canEditStructure: boolean;
  isUnlinking: boolean;
  isSyncing: boolean;
  onUnlink: () => void;
  onSync: () => void;
  onEditEvaluators?: () => void;
}

// Card do form vinculado: prévia, estado da cópia, quem avalia/avaliou e as ações.
const PresentationProjectFormPopover: React.FC<PresentationProjectFormPopoverProps> = ({
  isOpen,
  onClose,
  triggerRef,
  onMouseEnter,
  onMouseLeave,
  form,
  projectName,
  usageCount,
  evaluatorsView: { isFinished, evaluators },
  canEditStructure,
  isUnlinking,
  isSyncing,
  onUnlink,
  onSync,
  onEditEvaluators,
}) => {
  const canEditOrigin = !!form.canEditOrigin && !!form.originFormId;
  const canSync = canEditStructure && canEditOrigin && !!form.outdated && !!form.originAvailable;
  const outdatedHint = resolveOutdatedHint({
    outdated: !!form.outdated,
    originAvailable: !!form.originAvailable,
    canEditStructure,
    canEditOrigin,
    usageCount,
  });

  return (
    <BasePopover
      isOpen={isOpen}
      onClose={onClose}
      triggerRef={triggerRef}
      placement="bottom-start"
      className={styles.card}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      maxWidth={280}
      maxHeight={440}
    >
      <AvatarWrap
        src={form.formSnapshotUrl}
        alt={`Prévia de ${form.title}`}
        icon={FaRegFileAlt}
        shape="banner"
        size={128}
        radius={10}
        color={formThemeHex(form.themeColor)}
        className={styles.preview}
      />

      <div className={styles.body}>
        <div className={styles.titleRow}>
          <span className={styles.title}>{form.title}</span>
          {/* A cópia não se edita: o atalho abre o ORIGINAL da biblioteca, só para quem pode editá-lo. */}
          {canEditOrigin && (
            <ButtonLink
              to={`${CompleteFormBuilderPaths.BUILD_FORM}/${form.originFormId}`}
              variant="ghost"
              scheme="neutral"
              size="sm"
              iconOnly
              leftIcon={LuExternalLink}
              aria-label={`Abrir o original de ${form.title} no editor`}
            />
          )}
        </div>
        {form.description && <p className={styles.description}>{form.description}</p>}
        <div className={styles.meta}>
          <EventResourceStatusBadge
            {...(form.outdated
              ? { label: "Desatualizado", variant: "warning" as const, icon: LuTriangleAlert }
              : { label: "Em dia com a biblioteca", variant: "success" as const, icon: LuCircleCheck })}
          />
          <span>{formatCount(form.questionCount ?? 0, "pergunta", "perguntas")}</span>
          <span>·</span>
          <span>{usageCount > 1 ? `Em ${usageCount} projetos` : `Só em ${projectName}`}</span>
        </div>
        {outdatedHint && <p className={styles.hint}>{outdatedHint}</p>}

        <div className={styles.evaluators}>
          <span className={styles.evaluatorsLabel}>
            <LuUserCheck size={13} /> {isFinished ? "Quem avaliou" : "Quem avalia"}
          </span>
          {evaluators.length === 0 ? (
            isFinished ? (
              <span className={styles.emptyText}>
                <LuUserX size={13} /> Ninguém avaliou este formulário.
              </span>
            ) : (
              <span className={styles.openText}>
                <LuDoorOpen size={13} /> Aberto — qualquer participante pode pegar para avaliar.
              </span>
            )
          ) : (
            <ul className={styles.evaluatorList}>
              {evaluators.map((user) => (
                <li key={user.id}>
                  <AvatarWrap
                    src={user.avatar ?? undefined}
                    alt={user.name}
                    icon={FaUser}
                    shape="circle"
                    size={22}
                    fallbackIconSize={10}
                    scheme="gray"
                  />
                  <span>{user.name}</span>
                  {user.isExternal ? (
                    <span className={styles.claimedTag}>externo</span>
                  ) : (
                    user.claimed && <span className={styles.claimedTag}>pegou a vaga</span>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {(canEditStructure || onEditEvaluators) && (
        <div className={styles.actions}>
          {onEditEvaluators && (
            <Button
              size="sm"
              variant="outline"
              scheme="neutral"
              leftIcon={LuUserCheck}
              onClick={() => {
                onClose();
                onEditEvaluators();
              }}
            >
              Quem avalia
            </Button>
          )}
          {canSync && (
            <Button size="sm" variant="outline" scheme="warning" leftIcon={LuRefreshCw} loading={isSyncing} onClick={onSync}>
              Atualizar
            </Button>
          )}
          {canEditStructure && (
            <Button
              size="sm"
              variant="ghost"
              scheme="danger"
              leftIcon={LuLink2Off}
              loading={isUnlinking}
              onClick={() => {
                onClose();
                onUnlink();
              }}
            >
              Desvincular
            </Button>
          )}
        </div>
      )}
    </BasePopover>
  );
};

export default PresentationProjectFormPopover;
