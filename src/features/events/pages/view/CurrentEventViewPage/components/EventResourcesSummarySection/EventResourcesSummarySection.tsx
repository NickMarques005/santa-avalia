import React from "react";
import SectionHeader from "../SectionHeader";
import {
  LuArrowRight,
  LuBookOpen,
  LuClipboardList,
  LuFileChartLine,
  LuFilePenLine,
  LuFileText,
  LuLayers,
} from "react-icons/lu";
import { BsFileEarmark } from "react-icons/bs";
import { FaRegFileExcel, FaRegFilePdf, FaRegFileWord } from "react-icons/fa";
import styles from "./EventResourcesSummarySection.module.scss";
import type { EventCompactResources } from "@/features/events/types/event.compact.resources.types";

type ResourceType = "disciplines" | "forms" | "evaluations" | "reports";

const FORMAT_ICON: Record<
  string,
  React.ComponentType<{ size?: number }>
> = {
  pdf: FaRegFilePdf,
  xls: FaRegFileExcel,
  xlsx: FaRegFileExcel,
  csv: FaRegFileExcel,
  doc: FaRegFileWord,
  docx: FaRegFileWord,
};

// Sem cor por formato: o glifo (PDF/Excel/Word) já diferencia, a cor vem do tema
const FormatIcon: React.FC<{ format?: string; size?: number }> = ({
  format = "",
  size = 13,
}) => {
  const Icon = FORMAT_ICON[format.toLowerCase()] ?? BsFileEarmark;
  return <Icon size={size} />;
};

interface PillItem {
  id: string;
  label: string;
  avatarUrl?: string | null;
  avatarNode?: React.ReactNode;
}

// Todo pill — com ou sem avatar — vive no mesmo iconWrap circular; sem imagem,
// o ícone de fallback fica sobre fundo rosado (nunca solto).
const ResourcePill: React.FC<{
  item: PillItem;
  fallbackIcon: React.ReactNode;
}> = ({ item, fallbackIcon }) => (
  <span className={styles.pill} title={item.label}>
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

interface ResourceCardProps {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  count: number;
  emptyIcon: React.ReactNode;
  emptyLabel: string;
  viewAllLabel: string;
  viewAllAriaLabel: string;
  onViewAll?: () => void;
  pillItems: PillItem[];
  fallbackIcon: React.ReactNode;
}

const ResourceCard: React.FC<ResourceCardProps> = ({
  icon,
  title,
  subtitle,
  count,
  emptyIcon,
  emptyLabel,
  viewAllLabel,
  viewAllAriaLabel,
  onViewAll,
  pillItems,
  fallbackIcon,
}) => {
  const visible = pillItems.slice(0, MAX_VISIBLE_PILLS);
  const overflow = Math.max(0, count - visible.length);

  return (
    <article className={styles.card}>
      <span className={styles.cardBadge} aria-hidden="true">
        {icon}
      </span>
      <span className={styles.cardCount} aria-label={`${count} ${title}`}>
        {count}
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
              <span className={styles.overflowPill}>+{overflow}</span>
            )}
          </div>
        ) : (
          <div className={styles.empty}>
            <span className={styles.emptyIcon} aria-hidden="true">
              {emptyIcon}
            </span>
            <span className={styles.emptyText}>{emptyLabel}</span>
          </div>
        )}
      </div>

      {/* Só existe quando há o que ver */}
      {count > 0 && (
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
  resources?: EventCompactResources | null;
  onViewAll?: (type: ResourceType) => void;
}

const EventResourcesSummarySection: React.FC<
  EventResourcesSummarySectionProps
> = ({ resources, onViewAll }) => {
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

  return (
    <section className={styles.wrapper} aria-labelledby="event-resources-title">
      <SectionHeader
        icon={<LuLayers size={17} />}
        eyebrow="Recursos do evento"
        titleId="event-resources-title"
        title="Tudo o que compõe o evento"
        subtitle="Acesse as disciplinas, formulários, avaliações e relatórios do evento."
        actions={
          <span className={styles.totalBadge}>
            <strong>{totalResources}</strong>
            {totalResources === 1 ? "recurso" : "recursos"}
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
          onViewAll={() => onViewAll?.("disciplines")}
          fallbackIcon={<LuBookOpen size={12} />}
          pillItems={disciplines.map((d) => ({
            id: d.id,
            label: d.name,
            avatarUrl: d.avatarUrl ?? d.imageUrl,
          }))}
        />

        <ResourceCard
          icon={<LuFilePenLine size={20} />}
          title="Formulários"
          subtitle="Formulários e inscrições"
          count={formsTotal}
          emptyIcon={<LuFileText size={20} />}
          emptyLabel="Nenhum formulário ainda"
          viewAllLabel="Ver todos"
          viewAllAriaLabel="Ver todos os formulários"
          onViewAll={() => onViewAll?.("forms")}
          fallbackIcon={<LuFileText size={12} />}
          pillItems={forms.map((f) => ({
            id: f.id,
            label: f.title,
            avatarUrl: f.formSnapshotUrl,
          }))}
        />

        <ResourceCard
          icon={<LuClipboardList size={20} />}
          title="Avaliações"
          subtitle="Provas e avaliações"
          count={evaluationsTotal}
          emptyIcon={<LuClipboardList size={20} />}
          emptyLabel="Nenhuma avaliação ainda"
          viewAllLabel="Ver todas"
          viewAllAriaLabel="Ver todas as avaliações"
          onViewAll={() => onViewAll?.("evaluations")}
          fallbackIcon={<LuClipboardList size={12} />}
          pillItems={evaluations.map((e) => ({
            id: e.id,
            label: e.title || e.projectName || "Avaliação",
            avatarUrl: e.projectAvatarUrl,
          }))}
        />

        <ResourceCard
          icon={<LuFileChartLine size={20} />}
          title="Relatórios"
          subtitle="Documentos gerados"
          count={reportsTotal}
          emptyIcon={<LuFileChartLine size={20} />}
          emptyLabel="Nenhum relatório ainda"
          viewAllLabel="Ver todos"
          viewAllAriaLabel="Ver todos os relatórios"
          onViewAll={() => onViewAll?.("reports")}
          fallbackIcon={<LuFileText size={12} />}
          pillItems={reports.map((r) => ({
            id: r.id,
            label: r.title,
            avatarNode: <FormatIcon format={r.format} size={12} />,
          }))}
        />
      </div>
    </section>
  );
};

export default EventResourcesSummarySection;
