import RoutePagination from "@/shared/components/navigation/pagination/RoutePagination";
import usePageNavigation from "@/shared/hooks/navigation/page/usePageNavigation";
import {
  flattenDocItems,
  docConfig,
} from "@/features/documentation/config/docConfig";
import { CompleteDocumentationPaths } from "@/shared/constants/paths/main/documentationPaths";

interface DocPageNavigationProps {
  slug: string;
}

// Derivado fora do componente — lista estática
const docNavList = flattenDocItems(docConfig).map((item) => ({
  slug: item.slug,
  title: item.title,
  path: `${CompleteDocumentationPaths.ROOT}/${item.slug}`,
}));

const DocPageNavigation = ({ slug }: DocPageNavigationProps) => {
  const { prev, next } = usePageNavigation(docNavList, slug);

  return <RoutePagination prev={prev} next={next} />;
};

export default DocPageNavigation;
