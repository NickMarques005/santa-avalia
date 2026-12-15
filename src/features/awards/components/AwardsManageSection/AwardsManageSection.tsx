import React, { useState } from "react";
import { LuArrowDown, LuArrowUp, LuAward, LuPencil, LuPlus, LuTrash2 } from "react-icons/lu";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import Button from "@/shared/components/controls/toggle/button/Button";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import AwardCard from "@/features/awards/components/AwardCard";
import AwardFormFloatingPanel from "@/features/awards/components/AwardFormFloatingPanel";
import { useDeleteAward, useGetAwards, useReorderAwards } from "@/features/awards/services/awards.api";
import type { Award, AwardOwner, AwardsList } from "@/features/awards/types/award.types";
import styles from "./AwardsManageSection.module.scss";

/** Mesmo teto do backend (`MAX_AWARDS_PER_OWNER`). */
const MAX_AWARDS = 20;

interface AwardsManageSectionProps {
  owner: AwardOwner;
  /** Gestão: cria/edita/ordena/exclui e vê a regra e as notas. */
  canManage: boolean;
  /** Ação extra no cabeçalho (ex.: divulgar a premiação da apresentação). */
  headerAction?: React.ReactNode;
  /** Por que está travado (o backend devolve `published`): ex. "Retire a divulgação para editar". */
  lockedHint?: string;
  className?: string;
}

const formatScore = (value: number) => value.toLocaleString("pt-BR", { maximumFractionDigits: 2 });

const ruleSummary = (award: Award, list: AwardsList) => {
  const manual = award.winners.filter((winner) => winner.source === "manual").length;
  if (award.rule.type === "manual") return `Escolhidos à mão · ${award.winners.length} premiado(s)`;
  const minScore = ((award.rule.minPercentage ?? 0) * list.maxScore) / 100;
  const disciplines = list.disciplines.filter((discipline) => award.rule.disciplineIds.includes(discipline.id)).map((d) => d.name);
  return [
    `Nota mínima ${formatScore(minScore)}/${list.maxScore}`,
    disciplines.length > 0 ? disciplines.join(", ") : null,
    `${award.ruleMatchCount} pela regra`,
    manual > 0 ? `${manual} à mão` : null,
  ]
    .filter(Boolean)
    .join(" · ");
};

// Premiação de um evento/apresentação. Gestão monta os prêmios; os demais só veem os premiados depois da divulgação.
const AwardsManageSection: React.FC<AwardsManageSectionProps> = ({ owner, canManage, headerAction, lockedHint, className }) => {
  const { data: list, isLoading, isError } = useGetAwards(owner);
  const [editing, setEditing] = useState<Award | null | undefined>(undefined);
  const [deleting, setDeleting] = useState<Award | null>(null);
  const deleteMutation = useDeleteAward(owner);
  const reorderMutation = useReorderAwards(owner);
  const { success, error } = useRequestToast();

  const items = list?.items ?? [];
  const editable = canManage && !!list && !list.published;

  const move = (index: number, delta: number) => {
    const ids = items.map((award) => award.id);
    [ids[index], ids[index + delta]] = [ids[index + delta], ids[index]];
    reorderMutation.mutate({ ids }, { onError: (e) => error(e.message || "Não foi possível reordenar.") });
  };

  const confirmDelete = async () => {
    if (!deleting) return;
    try {
      await deleteMutation.mutateAsync({ awardId: deleting.id });
      success(`"${deleting.name}" foi removida.`, "Premiação removida");
      setDeleting(null);
    } catch (e) {
      error(e instanceof Error && e.message ? e.message : "Não foi possível remover a premiação.");
    }
  };

  const renderActions = (award: Award, index: number) =>
    editable ? (
      <>
        <IconToggleButton icon={LuArrowUp} ariaLabel="Subir" size="xs" variant="ghost" disabled={index === 0} onClick={() => move(index, -1)} />
        <IconToggleButton
          icon={LuArrowDown}
          ariaLabel="Descer"
          size="xs"
          variant="ghost"
          disabled={index === items.length - 1}
          onClick={() => move(index, 1)}
        />
        <IconToggleButton icon={LuPencil} ariaLabel="Editar premiação" size="xs" variant="ghost" onClick={() => setEditing(award)} />
        <IconToggleButton icon={LuTrash2} ariaLabel="Remover premiação" size="xs" variant="ghost" onClick={() => setDeleting(award)} />
      </>
    ) : null;

  const renderBody = () => {
    if (isError) return <p className={styles.muted}>Não foi possível carregar a premiação.</p>;
    if (isLoading || !list) return <p className={styles.muted}>Carregando a premiação…</p>;
    if (items.length === 0) {
      return (
        <EmptyStateFallback
          size="small"
          variant="minimal"
          icon={<LuAward size={22} />}
          title={canManage ? "Nenhuma premiação criada" : "Nenhuma premiação divulgada"}
          description={
            canManage
              ? "Reconheça os projetos de destaque com prêmios definidos por nota mínima ou por escolha da organização. Após a divulgação, os premiados ficam visíveis aos participantes."
              : "Quando houver premiação divulgada, os projetos premiados aparecem aqui."
          }
        />
      );
    }
    return (
      <div className={styles.list}>
        {items.map((award, index) => (
          <AwardCard
            key={award.id}
            award={award}
            maxScore={canManage ? list.maxScore : undefined}
            meta={canManage ? ruleSummary(award, list) : undefined}
            actions={renderActions(award, index)}
          />
        ))}
      </div>
    );
  };

  return (
    <ContentSection
      title="Premiação"
      description={
        canManage
          ? list?.published
            ? lockedHint ?? "A premiação está divulgada. Retire a divulgação para editar."
            : "Prévia provisória: os premiados por nota acompanham as notas até a divulgação."
          : undefined
      }
      compact
      className={className}
      headerSmallContent={
        <div className={styles.headerActions}>
          {headerAction}
          {editable && items.length < MAX_AWARDS && (
            <Button size="sm" variant="outline" scheme="neutral" leftIcon={LuPlus} onClick={() => setEditing(null)}>
              Nova premiação
            </Button>
          )}
        </div>
      }
    >
      {renderBody()}

      {list && editable && (
        <AwardFormFloatingPanel
          owner={owner}
          list={list}
          award={editing ?? null}
          isOpen={editing !== undefined}
          onClose={() => setEditing(undefined)}
        />
      )}
      <ConfirmationFloatingPanel
        isOpen={!!deleting}
        onClose={() => setDeleting(null)}
        onConfirm={confirmDelete}
        isLoading={deleteMutation.isPending}
        danger
        icon={LuTrash2}
        title="Remover premiação?"
        description={deleting ? `"${deleting.name}" deixa de existir; os projetos não perdem nada além do prêmio.` : undefined}
        confirmText="Remover"
      />
    </ContentSection>
  );
};

export default AwardsManageSection;
