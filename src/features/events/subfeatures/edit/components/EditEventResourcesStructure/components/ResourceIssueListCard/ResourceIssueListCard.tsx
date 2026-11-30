import React from "react";
import { LuArrowRight, LuCircleCheckBig } from "react-icons/lu";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import Button from "@/shared/components/controls/toggle/button/Button";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback/EmptyStateFallback";
import LinkCard from "@/shared/components/display/card/LinkCard";
import ResourceIssueImageWrapper from "./components/ResourceIssueImageWrapper/ResourceIssueImageWrapper";
import { ResourceIssueItem } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";
import styles from "./ResourceIssueListCard.module.scss";

interface ResourceIssueListCardProps {
  title: string;
  items: ResourceIssueItem[];
  isAttention?: boolean;
  maxVisible?: number;
  headerRight?: React.ReactNode;
  emptyText?: string;
  // título e ícone do EmptyStateFallback exibido quando não há itens —
  // cada seção que usa este card (Em atenção, Sem responsável, Vínculos
  // incompletos) passa um ícone condizente com o próprio tipo de conteúdo.
  emptyTitle?: React.ReactNode;
  emptyIcon?: React.ReactNode;
  viewAllLabel?: string;
  // total real quando `items` já vem pré-limitado pelo backend (ex:
  // DisciplineWithoutResponsibleSectionCard, que busca só os 5 primeiros) —
  // sem isso hiddenCount ficaria sempre 0 e o botão "ver todos" não apareceria.
  totalCount?: number;
  // quando informado, o botão "ver todos" vira uma ação (Button) que ativa
  // um filtro, em vez do ButtonLink sem destino real (href="#").
  onViewAll?: () => void;
}

const ResourceIssueListCard: React.FC<ResourceIssueListCardProps> = ({
  title,
  items,
  isAttention = false,
  maxVisible,
  headerRight,
  emptyText = "Nenhum item encontrado.",
  emptyTitle = "Tudo em dia",
  emptyIcon = <LuCircleCheckBig aria-hidden="true" />,
  viewAllLabel = "Ver todos",
  totalCount,
  onViewAll,
}) => {
  const visibleItems = maxVisible ? items.slice(0, maxVisible) : items;
  const effectiveTotal = totalCount ?? items.length;
  const hiddenCount = effectiveTotal - visibleItems.length;

  // O botão "ver todos" precisa aparecer sempre que houver algum item,
  // independente de estar truncando a lista visível (maxVisible só decide
  // quantos itens mostrar, não se o botão existe).
  const showViewAllLink = effectiveTotal > 0;
  const resolvedViewAllLabel =
    maxVisible && hiddenCount > 0 ? `Ver mais ${hiddenCount}` : viewAllLabel;

  const defaultHeaderRight =
    effectiveTotal > 0 ? (
      <span className={styles.countBadge}>{effectiveTotal}</span>
    ) : undefined;

  return (
    <PageSectionCard
      title={title}
      headerRight={headerRight ?? defaultHeaderRight}
    >
      <div className={styles.list}>
        {visibleItems.map((item) =>
          item.to ? (
            <LinkCard
              key={`${item.kind}-${item.id}`}
              to={item.to}
              title={item.title}
              description={item.issueLabel}
              icon={
                <ResourceIssueImageWrapper
                  kind={item.kind}
                  imageUrl={item.avatarUrl}
                  isAttention={isAttention}
                  severity={item.severity}
                />
              }
            />
          ) : (
            <div key={`${item.kind}-${item.id}`} className={styles.item}>
              <ResourceIssueImageWrapper
                kind={item.kind}
                imageUrl={item.avatarUrl}
                isAttention={isAttention}
                severity={item.severity}
              />
              <div className={styles.itemInfo}>
                <span className={styles.itemTitle}>{item.title}</span>
                <span className={styles.itemDesc}>{item.issueLabel}</span>
              </div>
            </div>
          ),
        )}

        {items.length === 0 && (
          <EmptyStateFallback
          size={"small"}
            icon={emptyIcon}
            title={emptyTitle}
            description={emptyText}
          />
        )}
      </div>

      {showViewAllLink &&
        (onViewAll ? (
          <Button
            variant="outline"
            scheme="primary"
            rightIcon={LuArrowRight}
            className={styles.viewAllLink}
            onClick={onViewAll}
          >
            {resolvedViewAllLabel}
          </Button>
        ) : (
          <ButtonLink
            href="#"
            variant="outline"
            scheme="primary"
            rightIcon={LuArrowRight}
            className={styles.viewAllLink}
          >
            {resolvedViewAllLabel}
          </ButtonLink>
        ))}
    </PageSectionCard>
  );
};

export default ResourceIssueListCard;
