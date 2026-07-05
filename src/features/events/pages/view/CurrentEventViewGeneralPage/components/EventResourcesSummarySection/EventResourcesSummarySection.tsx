import React from "react";
import ContentGroup from "@/shared/components/composition/group/ContentGroup";
import {
  LuBookMarked,
  LuBookOpen,
  LuClipboardPen,
  LuFileChartLine,
  LuFilePenLine,
  LuFileText,
  LuFolderOpen,
  LuLayers,
} from "react-icons/lu";
import { BsFileEarmark } from "react-icons/bs";
import { MdOutlineMenuBook } from "react-icons/md";
import { FaRegFileExcel, FaRegFilePdf, FaRegFileWord } from "react-icons/fa";
import { HiClipboardDocumentList } from "react-icons/hi2";
import styles from "./EventResourcesSummarySection.module.scss";
import type { EventCompactResources } from "@/shared/types/features/event/event.compact.resources.types";
import type {
  EvaluationStatus,
  CompactEvaluationView,
} from "@/shared/types/features/evaluation/evaluation.types";
import type { DisciplineItem } from "@/shared/types/features/discipline/discipline.types";
import type { CompactFormView } from "@/shared/types/features/form/form.item.types";
import type { CompactReportView } from "@/shared/types/features/report/report.types";

const EVAL_STATUS_COLOR: Record<EvaluationStatus, string> = {
  completed: "#16a34a",
  in_progress: "#d97706",
  paused: "#6b7280",
  available: "#2563eb",
  not_evaluated: "#9ca3af",
  no_show: "#dc2626",
};

const FORMAT_ICON: Record<
  string,
  React.ComponentType<{ size?: number; color?: string }>
> = {
  pdf: FaRegFilePdf,
  xls: FaRegFileExcel,
  xlsx: FaRegFileExcel,
  csv: FaRegFileExcel,
  doc: FaRegFileWord,
  docx: FaRegFileWord,
};

const FORMAT_COLOR: Record<string, string> = {
  pdf: "#dc2626",
  xls: "#16a34a",
  xlsx: "#16a34a",
  csv: "#059669",
  doc: "#2563eb",
  docx: "#2563eb",
};

const formatSize = (kb?: number | null): string => {
  if (!kb) return "";
  if (kb < 1024) return `${kb} KB`;
  return `${(kb / 1024).toFixed(1)} MB`;
};

const GhostItem: React.FC<{ opacity?: number; flex?: number }> = ({
  opacity = 0.5,
  flex,
}) => (
  <div
    className={`${styles.previewItem} ${styles.ghostItem}`}
    style={{ opacity, ...(flex ? { flex } : {}) }}
  />
);

const OverflowItem: React.FC<{ count: number }> = ({ count }) => (
  <div className={styles.overflowItem}>
    <span className={styles.overflowCount}>+{count}</span>
  </div>
);

interface HeroItemProps {
  imageUrl?: string | null;
  icon: React.ReactNode;
  label: string;
  subLabel?: string;
}

const HeroItem: React.FC<HeroItemProps> = ({
  imageUrl,
  icon,
  label,
  subLabel,
}) => (
  <div
    className={`${styles.previewItem} ${styles.heroItem}`}
    style={imageUrl ? { backgroundImage: `url(${imageUrl})` } : undefined}
  >
    <div className={styles.heroOverlay} />
    <div className={styles.heroContent}>
      <div className={styles.heroIconWrap}>{icon}</div>
      <span className={styles.heroLabel}>{label}</span>
      {subLabel && <span className={styles.heroSubLabel}>{subLabel}</span>}
    </div>
  </div>
);

const FormatIcon: React.FC<{
  format?: string;
  size?: number;
  color?: string;
}> = ({ format = "", size = 22, color }) => {
  const key = format.toLowerCase();
  const Icon = FORMAT_ICON[key] ?? BsFileEarmark;
  return <Icon size={size} color={color ?? FORMAT_COLOR[key] ?? "#6b7280"} />;
};

interface ResourceCardProps {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  count: number;
  children: React.ReactNode;
}

const ResourceCard: React.FC<ResourceCardProps> = ({
  icon,
  title,
  subtitle,
  count,
  children,
}) => (
  <div className={styles.resourceCard}>
    <div className={styles.cardHeader}>
      <div className={styles.cardIconWrap}>{icon}</div>
      <div className={styles.cardMeta}>
        <span className={styles.cardTitle}>{title}</span>
        <span className={styles.cardSubtitle}>{subtitle}</span>
      </div>
      <span className={styles.cardCount}>{count}</span>
    </div>
    {children}
  </div>
);

const DisciplinePreview: React.FC<{
  items: DisciplineItem[];
  total: number;
}> = ({ items, total }) => {
  const hero = items[0];
  const regular = items.slice(1, 3);
  const ghostCount = Math.max(0, 2 - regular.length);
  const overflow = Math.max(0, total - 3);

  return (
    <div className={styles.previewRow}>
      {hero ? (
        <HeroItem
          imageUrl={hero.imageUrl}
          icon={<MdOutlineMenuBook size={24} />}
          label={hero.name}
        />
      ) : (
        <GhostItem opacity={0.9} flex={1.5} />
      )}

      {regular.map((d) => (
        <div
          key={d.id}
          className={`${styles.previewItem} ${d.imageUrl ? styles.regularItemImg : styles.regularItem}`}
          style={
            d.imageUrl ? { backgroundImage: `url(${d.imageUrl})` } : undefined
          }
        >
          {d.imageUrl ? (
            <>
              <div className={styles.imgBottomOverlay} />
              <span className={styles.imgBottomLabel}>{d.name}</span>
            </>
          ) : (
            <>
              <div className={styles.fallbackIconWrap}>
                <LuBookOpen size={24} />
              </div>
              <span className={styles.regularName}>{d.name}</span>
            </>
          )}
        </div>
      ))}

      {Array.from({ length: ghostCount }).map((_, i) => (
        <GhostItem key={`g${i}`} opacity={0.55 - i * 0.15} />
      ))}

      {overflow > 0 && <OverflowItem count={overflow} />}
    </div>
  );
};

const FormPreview: React.FC<{ items: CompactFormView[]; total: number }> = ({
  items,
  total,
}) => {
  const hero = items[0];
  const regular = items.slice(1, 3);
  const ghostCount = Math.max(0, 2 - regular.length);
  const overflow = Math.max(0, total - 3);

  return (
    <div className={styles.previewRow}>
      {hero ? (
        <HeroItem
          imageUrl={hero.avatarUrl}
          icon={<HiClipboardDocumentList size={22} />}
          label={hero.title}
        />
      ) : (
        <GhostItem opacity={0.9} flex={1.5} />
      )}

      {regular.map((f) => (
        <div
          key={f.id}
          className={`${styles.previewItem} ${f.avatarUrl ? styles.regularItemImg : styles.regularItem}`}
          style={
            f.avatarUrl ? { backgroundImage: `url(${f.avatarUrl})` } : undefined
          }
        >
          {f.avatarUrl ? (
            <>
              <div className={styles.imgBottomOverlay} />
              <span className={styles.imgBottomLabel}>{f.title}</span>
            </>
          ) : (
            <>
              <div className={styles.fallbackIconWrap}>
                <LuFileText size={24} />
              </div>
              <span className={styles.regularName}>{f.title}</span>
            </>
          )}
        </div>
      ))}

      {Array.from({ length: ghostCount }).map((_, i) => (
        <GhostItem key={`g${i}`} opacity={0.55 - i * 0.15} />
      ))}

      {overflow > 0 && <OverflowItem count={overflow} />}
    </div>
  );
};

const EvaluationPreview: React.FC<{
  items: CompactEvaluationView[];
  total: number;
}> = ({ items, total }) => {
  const MAX_EVAL = 3;
  const preview = items.slice(0, MAX_EVAL);
  const ghostCount = Math.max(0, MAX_EVAL - preview.length);
  const overflow = Math.max(0, total - MAX_EVAL);

  return (
    <div className={styles.previewRow}>
      {preview.map((e, idx) => {
        const isHero = idx === 0;
        const statusColor = e.status ? EVAL_STATUS_COLOR[e.status] : "#9ca3af";
        const projectImg: string | undefined = e.projectAvatarUrl;
        const hasImg = !!projectImg;

        return (
          <div
            key={e.id}
            className={`${styles.previewItem} ${isHero ? styles.evalHeroItem : styles.evalItem}`}
          >
            {isHero && <div className={styles.heroOverlay} />}
            <div
              className={`${styles.evalContent} ${isHero ? styles.evalContentHero : ""}`}
            >
              <div
                className={`${styles.evalAvatar} ${isHero && hasImg ? styles.evalAvatarHeroImg : ""}`}
                style={
                  hasImg
                    ? {
                        backgroundColor: "transparent",
                        borderColor: isHero
                          ? "rgba(255,255,255,0.35)"
                          : "rgba(0,0,0,0.06)",
                      }
                    : {
                        backgroundColor: isHero
                          ? "rgba(255,255,255,0.15)"
                          : `${statusColor}22`,
                        borderColor: isHero
                          ? "rgba(255,255,255,0.3)"
                          : `${statusColor}55`,
                      }
                }
              >
                {hasImg ? (
                  <img
                    src={projectImg}
                    alt={e.projectName ?? ""}
                    className={styles.evalAvatarImg}
                  />
                ) : (
                  <LuFolderOpen
                    size={18}
                    color={isHero ? "rgba(255,255,255,0.9)" : statusColor}
                  />
                )}
              </div>
              <span
                className={`${styles.evalTitle} ${isHero ? styles.evalTitleHero : ""}`}
              >
                {e.title}
              </span>
              <span
                className={`${styles.evalProjectName} ${isHero ? styles.evalProjectNameHero : ""}`}
              >
                {e.projectName ?? "Projeto"}
              </span>
            </div>
          </div>
        );
      })}

      {Array.from({ length: ghostCount }).map((_, i) => (
        <GhostItem key={`g${i}`} opacity={0.5 - i * 0.15} />
      ))}

      {overflow > 0 && <OverflowItem count={overflow} />}
    </div>
  );
};

const ReportPreview: React.FC<{
  items: CompactReportView[];
  total: number;
}> = ({ items, total }) => {
  const hero = items[0];
  const regular = items.slice(1, 3);
  const ghostCount = Math.max(0, 2 - regular.length);
  const overflow = Math.max(0, total - 3);

  return (
    <div className={styles.previewRow}>
      {hero ? (
        <HeroItem
          icon={
            <FormatIcon
              format={hero.format}
              size={26}
              color="rgba(255,255,255,0.92)"
            />
          }
          label={hero.title}
          subLabel={formatSize(hero.fileSizeKb)}
        />
      ) : (
        <GhostItem opacity={0.9} flex={1.5} />
      )}

      {regular.map((r) => {
        const fmtColor =
          FORMAT_COLOR[r.format?.toLowerCase() ?? ""] ?? "#6b7280";
        return (
          <div
            key={r.id}
            className={`${styles.previewItem} ${styles.reportItem}`}
          >
            <div className={styles.reportIconRow}>
              <FormatIcon format={r.format} size={24} />
              <span
                className={styles.reportFormatBadge}
                style={{ color: fmtColor }}
              >
                {r.format?.toUpperCase()}
              </span>
            </div>
            <span className={styles.reportTitle}>{r.title}</span>
            {r.fileSizeKb && (
              <span className={styles.reportSize}>
                {formatSize(r.fileSizeKb)}
              </span>
            )}
          </div>
        );
      })}

      {Array.from({ length: ghostCount }).map((_, i) => (
        <GhostItem key={`g${i}`} opacity={0.55 - i * 0.15} />
      ))}

      {overflow > 0 && <OverflowItem count={overflow} />}
    </div>
  );
};

interface EventResourcesSummarySectionProps {
  resources?: EventCompactResources | null;
}

const EventResourcesSummarySection: React.FC<
  EventResourcesSummarySectionProps
> = ({ resources }) => (
  <ContentGroup
    title="Recursos do evento"
    groupIcon={<LuLayers color="currentColor" />}
    groupIconSize={18}
    hasDivider
    className={styles.wrapper}
  >
    <div className={styles.grid}>
      <ResourceCard
        icon={<LuBookMarked size={22} />}
        title="Disciplinas"
        subtitle="Conteúdos e materiais das disciplinas do evento."
        count={resources?.disciplines?.total ?? 0}
      >
        <DisciplinePreview
          items={resources?.disciplines?.items ?? []}
          total={resources?.disciplines?.total ?? 0}
        />
      </ResourceCard>

      <ResourceCard
        icon={<LuFilePenLine size={22} />}
        title="Formulários"
        subtitle="Formulários e inscrições do evento."
        count={resources?.forms?.total ?? 0}
      >
        <FormPreview
          items={resources?.forms?.items ?? []}
          total={resources?.forms?.total ?? 0}
        />
      </ResourceCard>

      <ResourceCard
        icon={<LuClipboardPen size={22} />}
        title="Avaliações"
        subtitle="Provas, questionários e avaliações do evento."
        count={resources?.evaluations?.total ?? 0}
      >
        <EvaluationPreview
          items={resources?.evaluations?.items ?? []}
          total={resources?.evaluations?.total ?? 0}
        />
      </ResourceCard>

      <ResourceCard
        icon={<LuFileChartLine size={26} />}
        title="Relatórios"
        subtitle="Documentos e relatórios gerados do evento."
        count={resources?.reports?.total ?? 0}
      >
        <ReportPreview
          items={resources?.reports?.items ?? []}
          total={resources?.reports?.total ?? 0}
        />
      </ResourceCard>
    </div>
  </ContentGroup>
);

export default EventResourcesSummarySection;
