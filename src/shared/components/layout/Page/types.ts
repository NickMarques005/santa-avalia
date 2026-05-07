export interface PageProps {
  header?: React.ReactNode;
  footer?: React.ReactNode;
  children: React.ReactNode;

  // Comportamento de scroll
  scrollable?: boolean; // o próprio Page vira o scroll container?

  // Classes para customização por página
  className?: string; // container raiz
  contentClassName?: string; // wrapper interno (o "defaultContent")
  bodyClassName?: string; // wrapper do children (o "page")

  // Padding contextual
  withHeader?: boolean; // padding-top para header fixo
  withBottomNav?: boolean; // padding-bottom para bottom nav mobile
  withFooter?: boolean;

  // IDs para scroll refs
  scrollId?: string;
}
