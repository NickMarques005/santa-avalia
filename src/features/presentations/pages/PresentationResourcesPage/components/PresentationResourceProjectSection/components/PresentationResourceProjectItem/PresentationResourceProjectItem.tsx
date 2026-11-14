import React from "react";
import clsx from "clsx";
import { HiDocumentText } from "react-icons/hi2";
import { LuEllipsisVertical, LuEye, LuLink, LuPencil, LuRefreshCw, LuTrash2, LuUsers, LuX } from "react-icons/lu";
import { TbFileAlert } from "react-icons/tb";
import Button from "@/shared/components/controls/toggle/button/Button";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import HoverInfoIconWrap from "@/shared/components/primitives/icon/HoverInfoIconWrap";
import type { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import EventResourceStatusBadge from "@/features/events/components/EventResourceStatusBadge";
import { getPresentationProjectStatusDisplay } from "@/features/presentations/helpers/presentationProjectStatusDisplay";
import PresentationProjectThumb from "../PresentationProjectThumb";
import type { PresentationResourceProjectItemProps } from "./types";
import styles from "./PresentationResourceProjectItem.module.scss";

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

// Um projeto da apresentação: dados, ações e os formulários vinculados como chips.
// Abaixo de 480px (container query) o Editar sai do botão e entra no menu.
const PresentationResourceProjectItem: React.FC<PresentationResourceProjectItemProps> = ({
  project,
  canEdit,
  canEditStructure,
  canRemove,
  isUnlinking,
  isSyncing,
  onView,
  onEdit,
  onRemove,
  onLinkForm,
  onUnlinkForm,
  onSyncForm,
}) => {
  const hasForms = !!project.forms?.length;

  const menu = (withEdit: boolean): ActionDropdownOption[] => [
    { label: "Visualizar", value: "view", icon: LuEye, onClick: () => onView(project) },
    ...(withEdit && canEdit ? [{ label: "Editar", value: "edit", icon: LuPencil, onClick: () => onEdit(project) }] : []),
    ...(canEdit && canRemove
      ? [{ label: "Remover", value: "remove", icon: LuTrash2, variant: "danger" as const, onClick: () => onRemove(project) }]
      : []),
  ];

  const renderMenu = (withEdit: boolean) => (
    <ActionDropdown
      actions={menu(withEdit)}
      icon={LuEllipsisVertical}
      iconSize={18}
      buttonSize="sm"
      buttonVariant="ghost"
      buttonScheme="neutral"
      ariaLabel={`Ações de ${project.name}`}
      dropdownMaxWidth={180}
      showChevron={false}
    />
  );

  return (
    <li className={styles.project}>
      <div className={styles.main}>
        <PresentationProjectThumb url={project.image?.url} />
        <span className={styles.info}>
          <span className={styles.name} title={project.name}>
            {project.name}
          </span>
          <span className={styles.meta}>
            <EventResourceStatusBadge {...getPresentationProjectStatusDisplay(project.status)} />
            <span className={styles.members}>
              <LuUsers /> {plural(project.groupMembers?.length ?? 0, "integrante", "integrantes")}
            </span>
            {!hasForms && (
              <HoverInfoIconWrap
                icon={TbFileAlert}
                scheme="warning"
                size="sm"
                title="Sem formulário vinculado"
                description={`${project.name} precisa de ao menos um formulário para a apresentação poder começar.`}
                ariaLabel={`${project.name} sem formulário vinculado`}
                className={styles.warning}
              />
            )}
          </span>
        </span>
        <div className={styles.actions}>
          {canEdit && (
            <span className={styles.wideOnly}>
              <Button size="sm" variant="ghost" scheme="neutral" leftIcon={LuPencil} onClick={() => onEdit(project)}>
                Editar
              </Button>
            </span>
          )}
          <span className={styles.wideOnly}>{renderMenu(false)}</span>
          <span className={styles.narrowOnly}>{renderMenu(true)}</span>
        </div>
      </div>

      {(hasForms || canEditStructure) && (
        <div className={styles.forms}>
          {(project.forms ?? []).map((form) => (
            <span key={form.id} className={clsx(styles.formChip, form.outdated && styles.formChipOutdated)}>
              <HiDocumentText /> {form.title}
              {form.outdated &&
                (canEditStructure ? (
                  <button
                    type="button"
                    className={styles.chipSync}
                    title="Desatualizado — atualizar para a versão da biblioteca"
                    aria-label={`Atualizar ${form.title}`}
                    disabled={isSyncing}
                    onClick={() => onSyncForm(form.id)}
                  >
                    <LuRefreshCw />
                  </button>
                ) : (
                  <HoverInfoIconWrap
                    icon={LuRefreshCw}
                    scheme="warning"
                    size="xs"
                    title="Formulário desatualizado"
                    description="A versão da biblioteca mudou depois que ele foi vinculado. Só dá para atualizar com a apresentação em rascunho."
                    ariaLabel={`${form.title} desatualizado`}
                  />
                ))}
              {canEditStructure && (
                <button
                  type="button"
                  className={styles.chipRemove}
                  aria-label={`Desvincular ${form.title}`}
                  disabled={isUnlinking}
                  onClick={() => onUnlinkForm(project, form.id)}
                >
                  <LuX />
                </button>
              )}
            </span>
          ))}
          {canEditStructure && (
            <Button size="sm" variant="ghost" scheme="neutral" leftIcon={LuLink} onClick={() => onLinkForm(project)}>
              Vincular formulário
            </Button>
          )}
        </div>
      )}
    </li>
  );
};

export default PresentationResourceProjectItem;
