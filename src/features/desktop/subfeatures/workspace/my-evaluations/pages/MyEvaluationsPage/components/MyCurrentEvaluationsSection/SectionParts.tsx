import React from "react";
import clsx from "clsx";
import type { IconType } from "react-icons";
import { LuChevronRight, LuClipboardList, LuFolderOpen } from "react-icons/lu";
import HoverOverflowListWrap from "@/shared/components/overlay/popover/HoverOverflowListWrap";
import useBreakpointDown from "@/shared/hooks/ui/useBreakpointDown";
import { formatClock, formatDayOfMonth, formatMonthShort, formatWeekdayShort } from "./sectionFormat.helpers";
import styles from "./MyCurrentEvaluationsSection.module.scss";

export type SectionTone = "neutral" | "amber" | "green";

// Mesma estrutura nos três estados com dados (zona principal + lista à direita + faixa de métricas), para a página
// não "pular" quando o estado muda. Fundo sempre branco: a cor entra só em chips, ícones e botões.
export const SectionCard: React.FC<{
  main: React.ReactNode;
  side: React.ReactNode;
  stats: SectionStat[];
  // Vazio (ainda sem arte em images.ts) → a coluna da imagem nem existe.
  illustration?: string;
  // Selo circular no canto inferior direito da ilustração (ex.: avatar do projeto).
  illustrationBadge?: React.ReactNode;
}> = ({ main, side, stats, illustration, illustrationBadge }) => (
  <section className={styles.card}>
    <div className={styles.cardBody}>
      {/* mainZone = container (largura da zona) · mainGrid = a grade que reage a ele. */}
      <div className={styles.mainZone}>
        <div className={styles.mainGrid}>
          <div className={styles.mainContent}>{main}</div>
          {illustration && (
            <div className={styles.illustrationWrap}>
              <img className={styles.illustration} src={illustration} alt="" loading="lazy" />
              {illustrationBadge && <div className={styles.illustrationBadge}>{illustrationBadge}</div>}
            </div>
          )}
        </div>
      </div>
      <aside className={styles.sideZone}>{side}</aside>
    </div>
    <StatsBar stats={stats} />
  </section>
);

// Imagem do projeto → tile com ícone (sem letras; o ícone padrão é o cubo do projeto).
export const ProjectAvatar: React.FC<{
  url: string | null;
  icon?: IconType;
  className?: string;
}> = ({ url, icon: Icon = LuClipboardList, className }) => (
  <div className={clsx(styles.avatar, !url && styles.avatarIcon, className)} aria-hidden="true">
    {url ? <img src={url} alt="" loading="lazy" /> : <Icon />}
  </div>
);

// Avatar circular do projeto (imagem ou ícone de pasta) para o selo da ilustração.
export const ProjectBadge: React.FC<{ url: string | null }> = ({ url }) => (
  <div className={styles.projectBadge} aria-hidden="true">
    {url ? <img src={url} alt="" loading="lazy" /> : <LuFolderOpen />}
  </div>
);

// "Folha de calendário": `lg` mostra mês · dia · hora (a hora some em telas pequenas, onde vai para o chip);
// `sm` (lista) mostra dia da semana · dia. `today` troca o mês por "HOJE" e pinta o dia com a cor de marca.
export const DateBlock: React.FC<{ iso: string; size?: "lg" | "sm"; today?: boolean }> = ({ iso, size = "lg", today }) => (
  <div className={clsx(styles.dateBlock, size === "sm" && styles.dateBlockSm)} aria-hidden="true">
    <span className={styles.dateTop}>{today ? "HOJE" : size === "lg" ? formatMonthShort(iso) : formatWeekdayShort(iso)}</span>
    <span className={clsx(styles.dateDay, today && styles.dateToday)}>{formatDayOfMonth(iso)}</span>
    {size === "lg" && <span className={styles.dateTime}>{formatClock(iso)}</span>}
  </div>
);

// Lead + cabeçalho (eyebrow e título) + corpo (contexto, progresso). Grade responsiva definida no SCSS.
// Sem `lead` (estado "concluídas") o texto ocupa a largura toda.
export const MainBlock: React.FC<{
  lead?: React.ReactNode;
  eyebrow: React.ReactNode;
  title: string;
  children?: React.ReactNode;
}> = ({ lead, eyebrow, title, children }) => (
  <div className={clsx(styles.mainRow, !lead && styles.mainRowNoLead)}>
    {lead && <div className={styles.mainLead}>{lead}</div>}
    <div className={styles.mainHead}>
      {eyebrow}
      <h2 className={styles.title}>{title}</h2>
    </div>
    {children && <div className={styles.mainBody}>{children}</div>}
  </div>
);

// Estado em texto + ícone colorido (sem dot — regra de design do projeto).
export const Eyebrow: React.FC<{ icon: IconType; tone?: SectionTone; children: React.ReactNode }> = ({
  icon: Icon,
  tone = "neutral",
  children,
}) => (
  <p className={clsx(styles.eyebrow, styles[`eyebrow_${tone}`])}>
    <Icon aria-hidden="true" />
    {children}
  </p>
);

export const MetaList: React.FC<{ items: { icon: IconType; text: string | null }[] }> = ({ items }) => (
  <ul className={styles.meta}>
    {items.map(
      ({ icon: Icon, text }) =>
        text && (
          <li key={text}>
            <Icon aria-hidden="true" />
            <span>{text}</span>
          </li>
        ),
    )}
  </ul>
);

// Chip neutro com relógio — a única menção de contagem/prazo do bloco. Vira âmbar quando está perto.
export const InfoChip: React.FC<{ icon: IconType; tone?: SectionTone; children: React.ReactNode }> = ({
  icon: Icon,
  tone = "neutral",
  children,
}) => (
  <span className={clsx(styles.chip, styles[`chip_${tone}`])}>
    <Icon aria-hidden="true" />
    {children}
  </span>
);

export const ProgressBar: React.FC<{ answered: number; total: number; tone?: SectionTone; label?: string }> = ({
  answered,
  total,
  tone = "amber",
  label,
}) => (
  <div className={styles.progress}>
    <div
      className={clsx(styles.progressTrack, styles[`progress_${tone}`])}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={answered}
    >
      <span style={{ width: `${total > 0 ? Math.min(100, (answered / total) * 100) : 0}%` }} />
    </div>
    <span className={styles.progressLabel}>{label ?? `${answered}/${total} questões`}</span>
  </div>
);

export interface SectionStat {
  key: string;
  icon: IconType;
  content: React.ReactNode;
}

const StatPill: React.FC<Omit<SectionStat, "key">> = ({ icon: Icon, content }) => (
  <span className={styles.statPill}>
    <Icon aria-hidden="true" />
    <span>{content}</span>
  </span>
);

// Faixa de métricas: pílulas lado a lado com `gap` (sem space-between). Em telas pequenas fica só a primeira
// (a principal) + "+N", que abre as demais em um popover (hover no desktop, toque no mobile).
const StatsBar: React.FC<{ stats: SectionStat[] }> = ({ stats }) => {
  const compact = useBreakpointDown("mobileLarge");
  const [first, ...rest] = stats;
  if (!first) return null;
  const visible = compact ? [first] : stats;
  const hidden = compact ? rest : [];
  return (
    <div className={styles.stats}>
      {visible.map((stat) => (
        <StatPill key={stat.key} icon={stat.icon} content={stat.content} />
      ))}
      {hidden.length > 0 && (
        <HoverOverflowListWrap
          items={hidden}
          getKey={(stat) => stat.key}
          renderItem={({ icon: Icon, content }) => (
            <span className={styles.statPlain}>
              <Icon aria-hidden="true" />
              <span>{content}</span>
            </span>
          )}
          placement="top-start"
          maxWidth={300}
          ariaLabel={`Mais ${hidden.length} informações`}
        >
          <span className={styles.statPill}>+{hidden.length}</span>
        </HoverOverflowListWrap>
      )}
    </div>
  );
};

// Lista da direita (próximas / na fila / respostas recentes).
export const SectionPanel: React.FC<{
  title: string;
  count?: number;
  footer?: React.ReactNode;
  children: React.ReactNode;
}> = ({ title, count, footer, children }) => (
  <>
    <h3 className={styles.panelTitle}>
      {title}
      {count !== undefined && <span className={styles.panelCount}>{count}</span>}
    </h3>
    <div className={styles.panelList}>{children}</div>
    {footer}
  </>
);

// Linha compacta; título em até 2 linhas (completo no tooltip se ainda estourar).
export const SectionRow: React.FC<{
  lead: React.ReactNode;
  title: string;
  sub: string;
  trailing?: React.ReactNode;
  onClick: () => void;
}> = ({ lead, title, sub, trailing, onClick }) => (
  <button type="button" className={styles.row} onClick={onClick} title={title}>
    {lead}
    <span className={styles.rowText}>
      <span className={styles.rowTitle}>{title}</span>
      <span className={styles.rowSub}>{sub}</span>
    </span>
    {trailing ?? <LuChevronRight className={styles.rowChevron} aria-hidden="true" />}
  </button>
);
