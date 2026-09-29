import React from "react";
import {
  LuEye,
  LuEyeOff,
  LuRotateCcw,
  LuPencilLine,
  LuExternalLink,
  LuTrash2,
} from "react-icons/lu";
import { TbFileTextSpark } from "react-icons/tb";
import AvatarWrap from "@/shared/components/primitives/avatar/AvatarWrap";
import Button from "@/shared/components/controls/toggle/button/Button";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import ControlTooltipWrapper from "@/shared/mui/components/tooltip/ControlTooltipWrapper";
import EventResourceStatusBadge from "@/features/events/components/EventResourceStatusBadge";
import { getFormStatusBadge } from "@/features/events/pages/edit/EditEventResourcesPages/EditFormResourcePage/constants/formBadge.config";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import { EditFormDetail } from "@/features/events/types/edit/resource/resource-overview.types";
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
}

// Botão principal muda com form.status: draft mostra "Publicar", published
// mostra "Despublicar" (mesmo par publish/unpublish de ProjectDetailHeader) e
// archived mostra "Restaurar para rascunho" — cada status só oferece a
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
}) => {
  const { isMobileLargeDown } = useResponsive();
  const statusBadge = getFormStatusBadge(form.status);

  const baseDropdownActions = getFormDetailActions({
    hasLinkedProjects,
    canArchive: form.status === "published",
  });
  const dropdownActions: ActionDropdownOption<FormDetailDropdownValue>[] = [
    ...baseDropdownActions.map((action, index) =>
      index === baseDropdownActions.length - 1
        ? { ...action, hasBottomDivider: true }
        : action,
    ),
    { label: "Excluir", value: "delete" as const, icon: LuTrash2, variant: "danger" as const },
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
            {form.status === "published" && (
              <Button
                leftIcon={LuEyeOff}
                variant="filled"
                scheme="primary"
                onClick={onUnpublish}
                loading={isMutating}
              >
                Despublicar
              </Button>
            )}
            {form.status === "archived" && (
              <Button
                leftIcon={LuRotateCcw}
                variant="filled"
                scheme="primary"
                onClick={onRestore}
                loading={isMutating}
              >
                Restaurar para rascunho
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
