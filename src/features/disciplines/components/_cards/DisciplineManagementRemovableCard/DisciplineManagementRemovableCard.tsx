import React from "react";
import clsx from "clsx";
import { FaGraduationCap } from "react-icons/fa6";
import { TbCube } from "react-icons/tb";
import BaseCard from "@/shared/components/display/card/_base/BaseCard";
import NameWithTooltip from "@/shared/components/display/tooltip/NameWithTooltip";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import {
  DisciplineDraftLike,
  DisciplineManagementRemovableCardProps,
} from "./types";
import styles from "./DisciplineManagementRemovableCard.module.scss";
import { LuMinus } from "react-icons/lu";

// Mesmo critério de matchesTemplatePayload no backend (discipline.services.ts):
// só continua "sendo o template" enquanto nenhum campo foi editado desde que
// foi selecionado. Configurar a disciplina e mudar qualquer coisa (nome,
// descrição, avatar, responsáveis) faz o rascunho virar uma disciplina
// personalizada — o badge de cubo deve sumir.
const isSameAsTemplate = (discipline: DisciplineDraftLike): boolean => {
  const snap = discipline.templateSnapshot;
  if (!snap) return false;
  return (
    discipline.name === snap.name &&
    (discipline.description ?? "") === (snap.description ?? "") &&
    (discipline.avatarUrl ?? null) === (snap.avatarUrl ?? null) &&
    JSON.stringify(discipline.academicResponsibles ?? []) ===
      JSON.stringify(snap.academicResponsibles ?? [])
  );
};

const DisciplineManagementRemovableCard: React.FC<DisciplineManagementRemovableCardProps> = ({
  discipline,
  selected = false,
  invalid = false,
  onSelect,
  onRemove,
  className,
}) => {
  const avatarUrl = discipline.avatarUrl || discipline.image?.url;
  // sem snapshot (rascunho antigo, ou criado do zero sem template) cai no
  // fallback anterior: só olha se tem templateId.
  const isTemplate = discipline.templateSnapshot
    ? isSameAsTemplate(discipline)
    : !!discipline.templateId;

  return (
    <BaseCard
      id={`discipline-draft-${discipline.id}`}
      as="button"
      ariaLabel={`Configurar ${discipline.name || "disciplina"}`}
      selected={selected}
      onClick={() => onSelect?.(discipline)}
      className={clsx(
        styles.card,
        selected && styles.selected,
        invalid && styles.invalid,
        className,
      )}
    >
      <div className={styles.content}>
        <div className={styles.iconWrapper}>
          <div className={clsx(styles.icon, !avatarUrl && styles.iconFallback)}>
            {avatarUrl ? (
              <img src={avatarUrl} alt={discipline.name} className={styles.avatar} />
            ) : (
              <FaGraduationCap size={16} color="#fff" />
            )}
          </div>
          {isTemplate && (
            <div className={styles.templateBadge} title="Baseado em template">
              <TbCube size={10} color="#374151" />
            </div>
          )}
        </div>

        <div className={styles.textWrapper}>
          <div className={styles.nameRow}>
            <NameWithTooltip
              text={discipline.name || "Sem nome"}
              fontWeight={400}
              fontSize="0.9rem"
              color={invalid ? "#b91c1c" : "#0f172a"}
            />
            {invalid && <span className={styles.invalidBadge}>Nome obrigatório</span>}
          </div>
          {discipline.description && <div className={styles.desc}>{discipline.description}</div>}
          {discipline.academicResponsibles && discipline.academicResponsibles.length > 0 && (
            <div className={styles.responsible}>
              Resp.: {discipline.academicResponsibles.map((r) => r.name).join(", ")}
            </div>
          )}
        </div>
      </div>

      {onRemove && (
        <IconToggleButton
          icon={LuMinus}
          ariaLabel={`Remover ${discipline.name || "disciplina"}`}
          scheme="neutral"
          variant="outline"
          size="xs"
          radius="circle"
          className={styles.removeButton}
          onClick={() => onRemove(discipline)}
        />
      )}
    </BaseCard>
  );
};

export default React.memo(DisciplineManagementRemovableCard);
