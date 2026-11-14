import React, { useEffect, useRef, useState } from "react";
import { LuArrowLeft, LuCircleHelp, LuExternalLink, LuX } from "react-icons/lu";
import DefaultDrawer from "@/shared/components/overlay/drawer/DefaultDrawer";
import IconTile from "@/shared/components/primitives/icon/IconTile";
import { findDocItemBySlug } from "@/features/documentation/config/docConfig";
import { useDocContent } from "@/features/documentation/hooks/useDocContent";
import { docPath } from "@/shared/constants/paths/main/documentationPaths";
import DocumentationRenderer from "../DocumentationRenderer";
import styles from "./HelpDrawer.module.scss";

const DOC_LINK_PREFIX = "/documentacao/";

interface HelpDrawerProps {
  open: boolean;
  onClose: () => void;
  /** Slug do docConfig aberto ao abrir o drawer (ex.: "form-builder/introducao"). */
  slug: string;
}

/** Ajuda contextual: renderiza a página da documentação no drawer, sem tirar o usuário da tela. */
const HelpDrawer: React.FC<HelpDrawerProps> = ({ open, onClose, slug }) => {
  const [history, setHistory] = useState<string[]>([slug]);
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const current = history[history.length - 1];
  const { content, isLoading, notFound } = useDocContent(current);
  const title = findDocItemBySlug(current)?.title ?? "Ajuda";

  useEffect(() => {
    if (open) setHistory([slug]);
  }, [open, slug]);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: 0 });
  }, [current]);

  // Links da doc navegam dentro do drawer; âncoras rolam o próprio drawer.
  const handleClick = (event: React.MouseEvent<HTMLDivElement>) => {
    const anchor = (event.target as HTMLElement).closest("a");
    const href = anchor?.getAttribute("href");
    if (!href || event.ctrlKey || event.metaKey) return;

    if (href.startsWith(DOC_LINK_PREFIX)) {
      event.preventDefault();
      const next = href.slice(DOC_LINK_PREFIX.length).split("#")[0];
      if (next !== current) setHistory((prev) => [...prev, next]);
    } else if (href.startsWith("#")) {
      event.preventDefault();
      bodyRef.current
        ?.querySelector(`[id="${CSS.escape(decodeURIComponent(href.slice(1)))}"]`)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <DefaultDrawer
      open={open}
      onClose={onClose}
      side="right"
      width="min(480px, 100vw)"
      variant="light"
      ariaLabel={`Ajuda: ${title}`}
    >
      <div className={styles.drawer}>
        <header className={styles.header}>
          {history.length > 1 && (
            <button
              type="button"
              className={styles.iconBtn}
              onClick={() => setHistory((prev) => prev.slice(0, -1))}
              aria-label="Voltar"
            >
              <LuArrowLeft size={18} />
            </button>
          )}
          <IconTile icon={LuCircleHelp} size="sm" color="#d12a30" />
          <div className={styles.headerText}>
            <span className={styles.eyebrow}>Ajuda</span>
            <h2 className={styles.title}>{title}</h2>
          </div>
          <button type="button" className={styles.iconBtn} onClick={onClose} aria-label="Fechar ajuda">
            <LuX size={18} />
          </button>
        </header>

        <div className={styles.body} ref={bodyRef} onClick={handleClick}>
          {isLoading && <p className={styles.hint}>Carregando…</p>}
          {!isLoading && (notFound || !content) && (
            <p className={styles.hint}>Não encontramos esta página da documentação.</p>
          )}
          {!isLoading && content && <DocumentationRenderer content={content} />}
        </div>

        <footer className={styles.footer}>
          <a href={docPath(current)} target="_blank" rel="noopener noreferrer" className={styles.fullLink}>
            Abrir na documentação completa
            <LuExternalLink size={14} aria-hidden />
          </a>
        </footer>
      </div>
    </DefaultDrawer>
  );
};

export default HelpDrawer;
