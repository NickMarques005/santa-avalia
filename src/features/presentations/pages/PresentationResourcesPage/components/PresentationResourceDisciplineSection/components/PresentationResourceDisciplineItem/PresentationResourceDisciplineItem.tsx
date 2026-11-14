import React from "react";
import { LuEllipsisVertical, LuGraduationCap, LuLink, LuPencil, LuTrash2, LuUnlink } from "react-icons/lu";
import { TbCube } from "react-icons/tb";
import Button from "@/shared/components/controls/toggle/button/Button";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import AvatarWrap from "@/shared/components/primitives/avatar/AvatarWrap";
import type { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import type { PresentationResourceDisciplineItemProps } from "./types";
import styles from "./PresentationResourceDisciplineItem.module.scss";

const metaOf = (description: string | null | undefined, responsibles: number) =>
  description || (responsibles ? `${responsibles} ${responsibles === 1 ? "responsável" : "responsáveis"}` : "Sem descrição");

// Uma disciplina da apresentação: avatar, nome (com marca de template), projetos vinculados e ações.
// Abaixo de 480px (container query) Editar e Remover entram no menu de ações.
const PresentationResourceDisciplineItem: React.FC<PresentationResourceDisciplineItemProps> = ({
  discipline,
  canEdit,
  projectCount,
  onEdit,
  onRemove,
  onLinkProjects,
  onUnlinkAll,
}) => {
  const menu = (compact: boolean): ActionDropdownOption[] => [
    ...(compact ? [{ label: "Editar", value: "edit", icon: LuPencil, onClick: () => onEdit(discipline) }] : []),
    { label: "Vincular projetos", value: "link", icon: LuLink, onClick: () => onLinkProjects(discipline) },
    {
      label: "Desvincular todos os projetos",
      value: "unlink-all",
      icon: LuUnlink,
      disabled: projectCount === 0,
      onClick: () => onUnlinkAll(discipline),
    },
    ...(compact
      ? [{ label: "Remover", value: "remove", icon: LuTrash2, variant: "danger" as const, onClick: () => onRemove(discipline) }]
      : []),
  ];

  const renderMenu = (compact: boolean) => (
    <ActionDropdown
      actions={menu(compact)}
      icon={LuEllipsisVertical}
      iconSize={18}
      buttonSize="sm"
      buttonVariant="ghost"
      buttonScheme="neutral"
      ariaLabel={`Ações de ${discipline.name}`}
      dropdownMaxWidth={280}
      showChevron={false}
    />
  );

  return (
    <li className={styles.row}>
      <AvatarWrap
        src={discipline.avatarUrl ?? discipline.image?.url ?? undefined}
        alt={discipline.name}
        icon={LuGraduationCap}
        shape="rounded"
        size={40}
        variant="glass"
        scheme="gray"
        fallbackIconSize={18}
      />
      <span className={styles.info}>
        <span className={styles.name} title={discipline.name}>
          {discipline.name}
          {discipline.isTemplate && <TbCube className={styles.templateIcon} title="Igual ao template de origem" />}
        </span>
        <span className={styles.meta}>
          {`${projectCount} ${projectCount === 1 ? "projeto" : "projetos"} · `}
          {metaOf(discipline.description, discipline.academicResponsibles?.length ?? 0)}
        </span>
      </span>
      {canEdit && (
        <span className={styles.actions}>
          <span className={styles.wideOnly}>
            <Button size="sm" variant="ghost" scheme="neutral" leftIcon={LuPencil} onClick={() => onEdit(discipline)}>
              Editar
            </Button>
            <Button
              size="sm"
              variant="ghost"
              scheme="danger"
              leftIcon={LuTrash2}
              aria-label={`Remover ${discipline.name}`}
              onClick={() => onRemove(discipline)}
            />
            {renderMenu(false)}
          </span>
          <span className={styles.narrowOnly}>{renderMenu(true)}</span>
        </span>
      )}
    </li>
  );
};

export default PresentationResourceDisciplineItem;
