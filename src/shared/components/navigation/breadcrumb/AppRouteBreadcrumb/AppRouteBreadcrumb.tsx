import React from "react";
import { Link, useLocation } from "react-router-dom";
import clsx from "clsx";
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

const AppRouteBreadcrumb: React.FC<AppRouteBreadcrumbProps> = ({
  size = "md",
  variant = "neutral",
  labelMap = {},
  prefix = { to: "/", label: "Home" },
  separator = defaultSeparator,
  className,
}) => {
  const loc = useLocation();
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

  return (
    <nav
      aria-label="breadcrumb"
      className={clsx(
        styles.routeBreadbrumb,
        styles[`size_${size}`],
        styles[`variant_${variant}`],
        className
      )}
    >
      <ol className={styles.list}>
        {prefix && (
          <li className={styles.item}>
            <Link to={prefix.to} className={styles.link}>
              {prefix.label}
            </Link>
            {parts.length > 0 && (
              <span className={styles.sepWrap}>{separator}</span>
            )}
          </li>
        )}
        {parts.map((p, idx) => {
          const isLast = idx === parts.length - 1;
          return (
            <li key={p.href} className={styles.item}>
              {isLast ? (
                <span className={styles.current} aria-current="page">
                  {p.label}
                </span>
              ) : (
                <Link to={p.href} className={styles.link}>
                  {p.label}
                </Link>
              )}
              {!isLast && (
                <span className={styles.sepWrap}>{separator}</span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default AppRouteBreadcrumb;