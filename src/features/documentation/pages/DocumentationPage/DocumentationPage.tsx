import { useParams, Navigate } from "react-router-dom";
import { useDocContent } from "@/features/documentation/hooks/useDocContent";
import {
  buildDocLabelMap,
  findDocItemBySlug,
  findFirstChildSlug,
} from "@/features/documentation/config/docConfig";
import {
  CompleteDocumentationPaths,
  docPath,
} from "@/shared/constants/paths/main/documentationPaths";
import AppRouteBreadcrumb from "@/shared/components/navigation/breadcrumb/AppRouteBreadcrumb";
import DocPageNavigation from "@/features/documentation/pages/DocumentationPage/components/DocPageNavigation/DocPageNavigation";
import styles from "./DocumentationPage.module.scss";
import { DocContentProps } from "./types";
import DocRenderer from "../../components/DocumentationRenderer";
import SkeletonDocPage from "./components/SkeletonDocPage/SkeletonDocPage";
import { useExtractToc } from "../../hooks/useTableOfContents";
import DocTableOfContents from "./components/DocTableContents/DocTabletContents";
import { DocItem } from "@/features/documentation/types/documentation.types";

// Gerado uma vez fora do componente — sem re-render desnecessário
const DOC_LABEL_MAP = buildDocLabelMap();

const DocNotFound = () => (
  <div className={styles.notFound}>
    <h2 className={styles.notFoundTitle}>Página não encontrada</h2>
    <p className={styles.notFoundText}>
      O tópico que você está procurando não existe ou foi movido.
    </p>
  </div>
);

interface DocPageContentProps {
  slug: string;
  docItem: DocItem;
}

/**
 * Renderiza o conteúdo da página quando o docItem já foi validado.
 */
const DocPageContent = ({ slug, docItem }: DocPageContentProps) => {
  const { content, isLoading, notFound } = useDocContent(slug);
  const tocItems = useExtractToc(content ?? "");

  if (isLoading) return <SkeletonDocPage />;
  if (notFound || !content) return <DocNotFound />;

  return (
    <div className={styles.layout}>
      <article className={styles.page}>
        {/* Breadcrumb + título */}
        <header className={styles.header}>
          <AppRouteBreadcrumb
            size="sm"
            variant="red"
            labelMap={DOC_LABEL_MAP}
          />
          <h1 className={styles.title}>{docItem.title}</h1>
        </header>

        <div className={styles.body}>
          <DocRenderer content={content} />
        </div>

        {/* Navegação entre páginas */}
        <DocPageNavigation slug={slug} />
      </article>

      {/* Tabela de conteúdo lateral */}
      <DocTableOfContents items={tocItems} />
    </div>
  );
};

/**
 * Decide sincronamente se redireciona ou renderiza.
 * Se o slug não existe no docConfig, busca o primeiro filho e redireciona.
 * Nunca chama useDocContent para slugs inválidos — evita cascata de redirects.
 */
const DocContent = ({ slug }: DocContentProps) => {
  const docItem = findDocItemBySlug(slug);

  if (!docItem) {
    const firstChildSlug = findFirstChildSlug(slug);
    if (firstChildSlug) {
      return <Navigate to={docPath(firstChildSlug)} replace />;
    }
    return <DocNotFound />;
  }

  return <DocPageContent slug={slug} docItem={docItem} />;
};

const DocumentationPage = () => {
  const { "*": slug } = useParams();

  if (!slug) {
    return <Navigate to={CompleteDocumentationPaths.OVERVIEW} replace />;
  }

  return <DocContent key={slug} slug={slug} />;
};

export default DocumentationPage;
