import React, { useState } from "react";
import SectionHeader from "../SectionHeader";
import {
  LuArrowRight,
  LuBookOpen,
  LuClipboardList,
  LuFileChartLine,
  LuFilePenLine,
  LuFileText,
  LuLayers,
  LuLock,
} from "react-icons/lu";
import HoverOverflowListWrap from "@/shared/components/overlay/popover/HoverOverflowListWrap";
import clsx from "clsx";
import styles from "./EventResourcesSummarySection.module.scss";
import type { EventCompactResources } from "@/features/events/types/event.compact.resources.types";
import ResourcesListFloatingPanel from "./components/ResourcesListFloatingPanel";
import { mapResourceItems } from "./helpers/resourceListItems";
import type { PillItem, ResourceType } from "./types";

export type { ResourceType };

// Todo pill — com ou sem avatar — vive no mesmo iconWrap circular; sem imagem,
// o ícone de fallback fica sobre fundo rosado (nunca solto).
const ResourcePill: React.FC<{
  item: PillItem;
  fallbackIcon: React.ReactNode;
  plain?: boolean;
}> = ({ item, fallbackIcon, plain }) => (
  <span
    className={clsx(styles.pill, plain && styles.pillPlain)}
    title={item.label}
  >
    <span className={styles.pillIcon}>
      {item.avatarUrl ? (
        <img src={item.avatarUrl} alt="" className={styles.pillImg} />
      ) : (
        (item.avatarNode ?? fallbackIcon)
      )}
    </span>
    <span className={styles.pillLabel}>{item.label}</span>
  </span>
);

const MAX_VISIBLE_PILLS = 4;
const REMAINING_ENTRY_ID = "__remaining__";

// Linha do popover do "+X": um pill de verdade, ou o aviso de que ainda há
// itens além dos que o backend trouxe na prévia.
type OverflowEntry =
  | { id: string; item: PillItem }
  | { id: typeof REMAINING_ENTRY_ID; remaining: number };

interface ResourceCardProps {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  count: number;
  restricted?: boolean;
  emptyIcon: React.ReactNode;
  emptyLabel: string;
  restrictedLabel?: string;
  viewAllLabel: string;
  viewAllAriaLabel: string;
  onViewAll: () => void;
  pillItems: PillItem[];
  fallbackIcon: React.ReactNode;
}

const ResourceCard: React.FC<ResourceCardProps> = ({
  icon,
  title,
  subtitle,
  count,
  restricted = false,
  emptyIcon,
  emptyLabel,
  restrictedLabel = "Acesso restrito",
  viewAllLabel,
  viewAllAriaLabel,
  onViewAll,
  pillItems,
  fallbackIcon,
}) => {
  const visible = pillItems.slice(0, MAX_VISIBLE_PILLS);
  const overflow = Math.max(0, count - visible.length);

  const overflowEntries: OverflowEntry[] = pillItems
    .slice(MAX_VISIBLE_PILLS)
    .map((item) => ({ id: item.id, item }));
  const beyondPreview = Math.max(0, count - pillItems.length);
  if (beyondPreview > 0) {
    overflowEntries.push({ id: REMAINING_ENTRY_ID, remaining: beyondPreview });
  }

  return (
    <article className={styles.card}>
      <span className={styles.cardBadge} aria-hidden="true">
        {icon}
      </span>
      <span
        className={styles.cardCount}
        aria-label={restricted ? `${title}: acesso restrito` : `${count} ${title}`}
      >
        {restricted ? "—" : count}
      </span>

      <h3 className={styles.cardTitle}>{title}</h3>
      <p className={styles.cardSubtitle}>{subtitle}</p>

      <div className={styles.cardBody}>
        {count > 0 ? (
          <div className={styles.pills}>
            {visible.map((item) => (
              <ResourcePill
                key={item.id}
                item={item}
                fallbackIcon={fallbackIcon}
              />
            ))}
            {overflow > 0 && (
              <span className={styles.overflowWrap}>
                <HoverOverflowListWrap
                  items={overflowEntries}
                  getKey={(entry) => entry.id}
                  renderItem={(entry) =>
                    "item" in entry ? (
                      <ResourcePill
                        item={entry.item}
                        fallbackIcon={fallbackIcon}
                        plain
                      />
                    ) : (
                      <span className={styles.overflowRemaining}>
                        e mais {entry.remaining}…
                      </span>
                    )
                  }
                  title={`Mais ${title.toLowerCase()}`}
                  maxWidth={280}
                  className={styles.overflowPill}
                  ariaLabel={`Mais ${overflow} ${title.toLowerCase()}`}
                >
                  +{overflow}
                </HoverOverflowListWrap>
              </span>
            )}
          </div>
        ) : (
          <div className={styles.empty}>
            <span className={styles.emptyIcon} aria-hidden="true">
              {restricted ? <LuLock size={20} /> : emptyIcon}
            </span>
            <span className={styles.emptyText}>
              {restricted ? restrictedLabel : emptyLabel}
            </span>
          </div>
        )}
      </div>

      {/* Abre o painel de listagem — só existe quando há o que listar (recurso restrito/vazio não tem itens) */}
      {pillItems.length > 0 && (
        <button
          type="button"
          className={styles.viewAll}
          onClick={onViewAll}
          aria-label={viewAllAriaLabel}
        >
          {viewAllLabel}
          <LuArrowRight size={14} />
        </button>
      )}
    </article>
  );
};

interface EventResourcesSummarySectionProps {
  eventId: string;
  resources?: EventCompactResources | null;
}

// `isOpen` separado de `type`: ao fechar o painel o tipo continua definido
// pra animação de saída não esvaziar o conteúdo.
interface PanelState {
  type: ResourceType;
  isOpen: boolean;
}

const EventResourcesSummarySection: React.FC<
  EventResourcesSummarySectionProps
> = ({ eventId, resources }) => {
  const [panel, setPanel] = useState<PanelState | null>(null);
  const openPanel = (type: ResourceType) => setPanel({ type, isOpen: true });
  const closePanel = () =>
    setPanel((current) => (current ? { ...current, isOpen: false } : current));

  const disciplines = resources?.disciplines?.items ?? [];
  const disciplinesTotal = resources?.disciplines?.total ?? disciplines.length;

  const forms = resources?.forms?.items ?? [];
  const formsTotal = resources?.forms?.total ?? forms.length;

  const evaluations = resources?.evaluations?.items ?? [];
  const evaluationsTotal = resources?.evaluations?.total ?? evaluations.length;

  const reports = resources?.reports?.items ?? [];
  const reportsTotal = resources?.reports?.total ?? reports.length;

  const totalResources =
    disciplinesTotal + formsTotal + evaluationsTotal + reportsTotal;

  const disciplinePills = mapResourceItems("disciplines", disciplines);
  const formPills = mapResourceItems("forms", forms);
  const evaluationPills = mapResourceItems("evaluations", evaluations);
  const reportPills = mapResourceItems("reports", reports);

  return (
    <section className={styles.wrapper} aria-labelledby="event-resources-title">
      <SectionHeader
        icon={<LuLayers size={17} />}
        eyebrow="Recursos do evento"
        titleId="event-resources-title"
        title="Tudo o que compõe o evento"
        subtitle="Acesse as disciplinas, formulários, avaliações e relatórios do evento."
        actions={
          <span
            className={styles.totalBadge}
            aria-label={`${totalResources} ${totalResources === 1 ? "recurso" : "recursos"} no evento`}
          >
            <span className={styles.totalIcon} aria-hidden="true">
              <LuLayers />
            </span>
            <span className={styles.totalInfo}>
              <span className={styles.totalValue}>{totalResources}</span>
              <span className={styles.totalLabel}>
                {totalResources === 1 ? "recurso" : "recursos"}
              </span>
            </span>
          </span>
        }
      />

      <div className={styles.grid}>
        <ResourceCard
          icon={<LuBookOpen size={20} />}
          title="Disciplinas"
          subtitle="Conteúdos do evento"
          count={disciplinesTotal}
          emptyIcon={<LuBookOpen size={20} />}
          emptyLabel="Nenhuma disciplina ainda"
          viewAllLabel="Ver todas"
          viewAllAriaLabel="Ver todas as disciplinas"
          onViewAll={() => openPanel("disciplines")}
          fallbackIcon={<LuBookOpen size={12} />}
          pillItems={disciplinePills}
        />

        <ResourceCard
          icon={<LuFilePenLine size={20} />}
          title="Formulários"
          subtitle="Formulários e inscrições"
          count={formsTotal}
          restricted={resources?.forms?.restricted}
          emptyIcon={<LuFileText size={20} />}
          emptyLabel="Nenhum formulário ainda"
          restrictedLabel="Restrito aos membros do evento"
          viewAllLabel="Ver todos"
          viewAllAriaLabel="Ver todos os formulários"
          onViewAll={() => openPanel("forms")}
          fallbackIcon={<LuFileText size={12} />}
          pillItems={formPills}
        />

        <ResourceCard
          icon={<LuClipboardList size={20} />}
          title="Avaliações"
          subtitle="Provas e avaliações"
          count={evaluationsTotal}
          restricted={resources?.evaluations?.restricted}
          emptyIcon={<LuClipboardList size={20} />}
          emptyLabel="Nenhuma avaliação ainda"
          restrictedLabel="Restrito a quem gerencia as avaliações"
          viewAllLabel="Ver todas"
          viewAllAriaLabel="Ver todas as avaliações"
          onViewAll={() => openPanel("evaluations")}
          fallbackIcon={<LuClipboardList size={12} />}
          pillItems={evaluationPills}
        />

        <ResourceCard
          icon={<LuFileChartLine size={20} />}
          title="Relatórios"
          subtitle="Documentos gerados"
          count={reportsTotal}
          restricted={resources?.reports?.restricted}
          emptyIcon={<LuFileChartLine size={20} />}
          emptyLabel="Nenhum relatório ainda"
          restrictedLabel="Restrito a quem gera relatórios"
          viewAllLabel="Ver todos"
          viewAllAriaLabel="Ver todos os relatórios"
          onViewAll={() => openPanel("reports")}
          fallbackIcon={<LuFileText size={12} />}
          pillItems={reportPills}
        />
      </div>

      {panel && (
        <ResourcesListFloatingPanel
          isOpen={panel.isOpen}
          onClose={closePanel}
          eventId={eventId}
          type={panel.type}
        />
      )}
    </section>
  );
};

export default EventResourcesSummarySection;
