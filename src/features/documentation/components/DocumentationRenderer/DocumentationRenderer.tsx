import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import type { Components } from "react-markdown";
import styles from "./DocumentationRenderer.module.scss";
import { DocRendererProps } from "./types";

const components: Components = {
  h1: () => null, // Título renderizado pelo componente da páginade documentação

  h2: ({ children, id }) => (
    <h2 id={id} className={styles.h2}>
      <a href={`#${id}`} className={styles.anchor} aria-hidden tabIndex={-1}>
        #
      </a>
      {children}
    </h2>
  ),

  h3: ({ children, id }) => (
    <h3 id={id} className={styles.h3}>
      <a href={`#${id}`} className={styles.anchor} aria-hidden tabIndex={-1}>
        #
      </a>
      {children}
    </h3>
  ),

  h4: ({ children, id }) => (
    <h4 id={id} className={styles.h4}>
      {children}
    </h4>
  ),

  p: ({ children }) => <p className={styles.paragraph}>{children}</p>,

  ul: ({ children }) => <ul className={styles.listUl}>{children}</ul>,
  ol: ({ children }) => <ol className={styles.listOl}>{children}</ol>,
  li: ({ children }) => <li className={styles.listItem}>{children}</li>,

  code: ({ children, className }) => {
    const isBlock = className?.includes("language-");
    if (isBlock)
      return (
        <code className={`${styles.codeBlock} ${className ?? ""}`}>
          {children}
        </code>
      );
    return <code className={styles.codeInline}>{children}</code>;
  },

  pre: ({ children }) => <pre className={styles.pre}>{children}</pre>,

  img: ({ src, alt, title }) => (
    <figure className={styles.figure}>
      <img src={src} alt={alt} className={styles.image} loading="lazy" />
      {title && <figcaption className={styles.figcaption}>{title}</figcaption>}
    </figure>
  ),

  blockquote: ({ children }) => (
    <blockquote className={styles.callout}>{children}</blockquote>
  ),

  a: ({ href, children }) => (
    <a
      href={href}
      className={styles.link}
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
    >
      {children}
    </a>
  ),

  table: ({ children }) => (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>{children}</table>
    </div>
  ),
  th: ({ children }) => <th className={styles.th}>{children}</th>,
  td: ({ children }) => <td className={styles.td}>{children}</td>,

  hr: () => <hr className={styles.divider} />,
};

const DocumentationRenderer = ({ content }: DocRendererProps) => (
  <div className={styles.renderer}>
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      rehypePlugins={[
        rehypeSlug,
        [rehypeAutolinkHeadings, { behavior: "prepend" }],
        rehypeHighlight,
      ]}
      components={components}
    >
      {content}
    </ReactMarkdown>
  </div>
);

export default DocumentationRenderer;
