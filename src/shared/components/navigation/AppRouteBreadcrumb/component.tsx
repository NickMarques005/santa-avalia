import React from "react";
import { Link, useLocation } from "react-router-dom";
import clsx from "clsx";
import styles from "./AppRouteBreadcrumb.module.scss";
import { AppRouteBreadcrumbProps } from "./types";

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
  labelMap = {},
  prefix = { to: "/", label: "Home" },
  separator = defaultSeparator,
  className,
}) => {
  const loc = useLocation();
  const path = loc.pathname.replace(/\/+$/, "");
  const segments = path.split("/").filter(Boolean);

  const parts = segments.map((seg, i) => {
    const href = "/" + segments.slice(0, i + 1).join("/");
    const label = labelMap[seg] ?? humanize(seg);
    return { href, label };
  });

  return (
    <nav aria-label="breadcrumb" className={clsx(styles.AppRouteBreadcrumb, styles[`size_${size}`], className)}>
      <ol className={styles.list}>
        {prefix && (
          <li className={styles.item}>
            <Link to={prefix.to} className={styles.link}>
              {prefix.label}
            </Link>
            {parts.length > 0 && <span className={styles.sepWrap}>{separator}</span>}
          </li>
        )}
        {parts.map((p, idx) => {
          const isLast = idx === parts.length - 1;
          return (
            <li key={p.href} className={styles.item}>
              {isLast ? (
                <span className={clsx(styles.current)} aria-current="page">
                  {p.label}
                </span>
              ) : (
                <Link to={p.href} className={styles.link}>
                  {p.label}
                </Link>
              )}
              {!isLast && <span className={styles.sepWrap}>{separator}</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default AppRouteBreadcrumb;