import React from "react";
import {
  LuEye,
  LuEyeOff,
  LuArchiveRestore,
  LuPencilLine,
  LuExternalLink,
  LuTrash2,
} from "react-icons/lu";
import { TbFileTextSpark } from "react-icons/tb";
import AvatarWrap from "@/shared/components/primitives/avatar/AvatarWrap";
import Button from "@/shared/components/controls/toggle/button/Button";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import ControlTooltipWrapper from "@/shared/mui/components/tooltip/ControlTooltipWrapper";
import AlertMessage from "@/shared/components/feedback/message/AlertMessage";
import EventResourceStatusBadge from "@/features/events/components/EventResourceStatusBadge";
import { getFormStatusBadge } from "@/features/events/subfeatures/edit/pages/EditEventResourcesPages/EditFormResourcePage/constants/formBadge.config";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import { EditFormDetail } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";
import {
  AttentionMessage,
  getAttentionMessageKey,
  getAttentionMessageText,
} from "@/shared/types/ui/attentionMessage.types";
import {
  FormDetailActionValue,
  getFormDetailActions,
} from "../../constants/formDetailActions";
import styles from "./FormDetailHeader.module.scss";

type FormDetailDropdownValue = FormDetailActionValue | "delete";

interface FormDetailHeaderProps {
  form: EditFormDetail;
  onPublish: () => void;
  onUnpublish: () => void;
  onRestore: () => void;
  onEditInformation: () => void;
  onOpenBuilder: () => void;
  onDelete: () => void;
  isMutating?: boolean;
  onSelectMoreAction: (value: FormDetailActionValue) => void;
  hasLinkedProjects?: boolean;
  // Formulário ligado a projeto publicado: despublicar/arquivar/excluir ficam desabilitados e o banner
  // explica o porquê (o backend recusaria — ver resourceLockReasons.helper.ts).
  lockReasons?: { unpublish?: string; archive?: string; delete?: string };
  lockSummary?: string;
  // Evento em andamento: esconde o "Despublicar" (o banner explica que a mudança é pela revisão).
  isLiveLocked?: boolean;
  // "Desvincular todos os projetos": bloqueado quando todos os vínculos são de projeto publicado; a nota
  // explica (ou avisa que os publicados ficam de fora).
  unlinkAllBlocked?: boolean;
  unlinkAllNote?: string;
  // Mesmos sinais de "Em atenção" da listagem (computeFormAttentionMessages) + motivo de não poder
  // publicar um rascunho — espelha os alertas de ProjectDetailHeader.
  attentionMessages?: AttentionMessage[];
  publishBlockedReason?: string;
}

// Botão principal muda com form.status: draft mostra "Publicar", published
// mostra "Despublicar" (mesmo par publish/unpublish de ProjectDetailHeader) e
// archived mostra "Desarquivar" — cada status só oferece a
// transição que o backend de fato aceita.
const FormDetailHeader: React.FC<FormDetailHeaderProps> = ({
  form,
  onPublish,
  onUnpublish,
  onRestore,
  onEditInformation,
  onOpenBuilder,
  onDelete,
  isMutating = false,
  onSelectMoreAction,
  hasLinkedProjects = false,
  lockReasons,
  lockSummary,
  isLiveLocked = false,
  unlinkAllBlocked = false,
  unlinkAllNote,
  attentionMessages = [],
  publishBlockedReason,
}) => {
  const { isMobileLargeDown } = useResponsive();
  const statusBadge = getFormStatusBadge(form.status);

  const baseDropdownActions = getFormDetailActions({
    hasLinkedProjects,
    canArchive: form.status === "draft" || form.status === "published",
    archiveBlockedReason: lockReasons?.archive,
    unlinkAllBlocked,
    unlinkAllNote,
  });
  const dropdownActions: ActionDropdownOption<FormDetailDropdownValue>[] = [
    ...baseDropdownActions.map((action, index) =>
      index === baseDropdownActions.length - 1
        ? { ...action, hasBottomDivider: true }
        : action,
    ),
    {
      label: "Mover para lixeira",
      value: "delete" as const,
      icon: LuTrash2,
      variant: "danger" as const,
      disabled: !!lockReasons?.delete,
      description: lockReasons?.delete,
    },
  ];

  const handleSelectAction = (value: FormDetailDropdownValue) => {
    if (value === "delete") {
      onDelete();
      return;
    }
    onSelectMoreAction(value);
  };

  return (
    <div className={styles.wrap}>
      <AvatarWrap
        src={form.formSnapshotUrl}
        alt={form.title}
        icon={TbFileTextSpark}
        shape="rounded"
        size={220}
        fallbackIconSize={36}
        aspectRatio={14 / 9}
        scheme="primary"
        variant={"glass"}
      />

      <div className={styles.info}>
        <h1 className={styles.title}>{form.title}</h1>

        <div className={styles.badgesRow}>
          <EventResourceStatusBadge
            label={statusBadge.label}
            variant={statusBadge.variant}
            icon={statusBadge.icon}
          />
          {typeof form.responsesCount === "number" && (
            <EventResourceStatusBadge
              label={`${form.responsesCount} ${form.responsesCount === 1 ? "resposta" : "respostas"}`}
              variant="neutral"
            />
          )}
        </div>

        {(form.fullDescription ?? form.description) && (
          <p className={styles.description}>
            {form.fullDescription ?? form.description}
          </p>
        )}

        {publishBlockedReason && (
          <AlertMessage dismissible={false}
            variant="warning"
            title="Não é possível publicar este formulário"
            description={publishBlockedReason}
            compact
            className={styles.attentionAlert}
          />
        )}

        {attentionMessages.map((item, index) => (
          <AlertMessage dismissible={false}
            key={getAttentionMessageKey(item, index)}
            variant="warning"
            title="Atenção"
            description={getAttentionMessageText(item)}
            compact
            className={styles.attentionAlert}
          />
        ))}

        {lockSummary && (
          <AlertMessage dismissible={false}
            variant="info"
            title={isLiveLocked ? "Evento em andamento — formulário travado" : "Formulário em uso por projeto publicado"}
            description={lockSummary}
            compact
            className={styles.lockAlert}
          />
        )}

        <div className={styles.actionsRow}>
          <div className={styles.actionsLeft}>
            {form.status === "draft" && (
              <Button
                leftIcon={LuEye}
                variant="filled"
                scheme="primary"
                onClick={onPublish}
                loading={isMutating}
              >
                Publicar
              </Button>
            )}
            {form.status === "published" && !isLiveLocked && (
              <span title={lockReasons?.unpublish}>
                <Button
                  leftIcon={LuEyeOff}
                  variant="filled"
                  scheme="primary"
                  onClick={onUnpublish}
                  loading={isMutating}
                  disabled={!!lockReasons?.unpublish}
                >
                  Despublicar
                </Button>
              </span>
            )}
            {form.status === "archived" && (
              <Button
                leftIcon={LuArchiveRestore}
                variant="filled"
                scheme="primary"
                onClick={onRestore}
                loading={isMutating}
              >
                Desarquivar
              </Button>
            )}

            <ControlTooltipWrapper title="Abrir no construtor">
              <Button
                leftIcon={LuExternalLink}
                variant="outline"
                scheme="neutral"
                iconOnly={isMobileLargeDown}
                aria-label="Abrir no construtor"
                onClick={onOpenBuilder}
              >
                Abrir no construtor
              </Button>
            </ControlTooltipWrapper>

            <ControlTooltipWrapper title="Editar informações">
              <Button
                leftIcon={LuPencilLine}
                variant="outline"
                scheme="neutral"
                iconOnly={isMobileLargeDown}
                aria-label="Editar informações"
                onClick={onEditInformation}
              >
                Editar informações
              </Button>
            </ControlTooltipWrapper>

            <ActionDropdown<FormDetailDropdownValue>
              iconOnly
              label="Mais ações"
              buttonVariant="outline"
              buttonScheme="neutral"
              dropdownVariant="light"
              showChevron={false}
              actions={dropdownActions}
              onSelect={handleSelectAction}
              dropdownMaxWidth={380}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FormDetailHeader;
