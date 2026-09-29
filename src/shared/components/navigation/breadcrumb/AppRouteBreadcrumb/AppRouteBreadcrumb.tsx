import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import clsx from "clsx";
import { LuEllipsis, LuHouse } from "react-icons/lu";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import styles from "./AppRouteBreadcrumb.module.scss";
import { AppRouteBreadcrumbProps } from "./types";
import { BREADCRUMB_HIDDEN } from "@/shared/constants/component/breadcrumb.values";

const defaultSeparator = <span className={styles.sep}>/</span>;

function humanize(segment: string) {
  if (!segment) return "";
  const clean = decodeURIComponent(segment).replace(/[-_]/g, " ");
  return clean
    .split(" ")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

// Acima disso, colapsa os níveis do meio num único item "..." — mostrar
// primeiro + último(s) nível(is) em vez de truncar o texto de cada item é o
// padrão recomendado pra trilhas muito longas.
// Em telas <= mobileLarge o limiar cai e menos níveis "de cauda" ficam
// visíveis (ver isMobileLargeDown abaixo) — o mesmo recurso "Recursos >
// Projetos > <nome do projeto>" some por trás do "..." bem mais cedo, porque
// a largura disponível é bem menor e nomes de evento/projeto podem ser longos.
const MAX_VISIBLE_PARTS_BEFORE_COLLAPSE = 4;
const MAX_VISIBLE_PARTS_BEFORE_COLLAPSE_MOBILE = 3;
const COLLAPSE_TAIL_COUNT = 2;
const COLLAPSE_TAIL_COUNT_MOBILE = 1;

const AppRouteBreadcrumb: React.FC<AppRouteBreadcrumbProps> = ({
  size = "md",
  variant = "neutral",
  labelMap = {},
  prefix = { to: "/", label: "Home" },
  separator = defaultSeparator,
  className,
}) => {
  const loc = useLocation();
  const navigate = useNavigate();
  const { isMobileLargeDown } = useResponsive();
  const path = loc.pathname.replace(/\/+$/, "");
  const segments = path.split("/").filter(Boolean);

  const parts = segments
    .map((seg, i) => {
      const label = labelMap[seg] ?? humanize(seg);
      // Segmento marcado como oculto — não aparece no breadcrumb
      if (label === BREADCRUMB_HIDDEN) return null;
      const href = "/" + segments.slice(0, i + 1).join("/");
      return { href, label };
    })
    .filter((p): p is { href: string; label: string } => p !== null);

  // Trilha longa demais: mantém primeiro + últimos nível(is) (o(s) último(s)
  // dá(ão) contexto imediato da página atual) e colapsa o resto num item
  // "..." clicável — nada de navegação fica escondido de fato, só agrupado
  // atrás de um clique, em vez de truncar o texto de cada nível. Em mobile
  // o limiar cai e sobra só 1 nível de cauda (a página atual), porque a
  // largura disponível não sustenta "primeiro + dois últimos" sem quebrar.
  const maxVisibleBeforeCollapse = isMobileLargeDown
    ? MAX_VISIBLE_PARTS_BEFORE_COLLAPSE_MOBILE
    : MAX_VISIBLE_PARTS_BEFORE_COLLAPSE;
  const tailCount = isMobileLargeDown
    ? COLLAPSE_TAIL_COUNT_MOBILE
    : COLLAPSE_TAIL_COUNT;
  const shouldCollapse = parts.length > maxVisibleBeforeCollapse;
  const collapsedParts = shouldCollapse ? parts.slice(1, -tailCount) : [];
  const visibleParts = shouldCollapse
    ? [parts[0]!, ...parts.slice(-tailCount)]
    : parts;
  const collapseInsertIndex = 1; // depois do primeiro item visível

  return (
    <nav
      aria-label="breadcrumb"
      className={clsx(
        styles.routeBreadcrumb,
        styles[`size_${size}`],
        styles[`variant_${variant}`],
        className
      )}
    >
      <ol className={styles.list}>
        {prefix && (
          <li className={styles.item}>
            <Link to={prefix.to} className={styles.link} title={prefix.label}>
              {isMobileLargeDown ? (
                <LuHouse size={14} aria-label={prefix.label} />
              ) : (
                prefix.label
              )}
            </Link>
            {visibleParts.length > 0 && (
              <span className={styles.sepWrap}>{separator}</span>
            )}
          </li>
        )}
        {visibleParts.map((p, idx) => {
          const isLast = idx === visibleParts.length - 1;
          return (
            <React.Fragment key={p.href}>
              {shouldCollapse && idx === collapseInsertIndex && (
                <li className={styles.item}>
                  <ActionDropdown
                    iconOnly
                    icon={LuEllipsis}
                    ariaLabel="Mostrar níveis ocultos da trilha"
                    buttonVariant="ghost"
                    buttonScheme="neutral"
                    buttonSize="sm"
                    showChevron={false}
                    toggleDropdownClassName={styles.collapsedTrigger}
                    actions={collapsedParts.map((cp) => ({
                      label: cp.label,
                      value: cp.href,
                    }))}
                    onSelect={(href) => navigate(href)}
                  />
                  <span className={styles.sepWrap}>{separator}</span>
                </li>
              )}
              <li className={clsx(styles.item, isLast && styles.currentItem)}>
                {isLast ? (
                  <span
                    className={styles.current}
                    aria-current="page"
                    title={p.label}
                  >
                    {p.label}
                  </span>
                ) : (
                  <Link to={p.href} className={styles.link} title={p.label}>
                    {p.label}
                  </Link>
                )}
                {!isLast && (
                  <span className={styles.sepWrap}>{separator}</span>
                )}
              </li>
            </React.Fragment>
          );
        })}
      </ol>
    </nav>
  );
};

export default AppRouteBreadcrumb;