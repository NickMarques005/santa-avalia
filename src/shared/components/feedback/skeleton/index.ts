
/** Bloco retangular genérico. Base de todo o sistema. */
export { default as SkeletonBox } from "./box/SkeletonBox";

/** Círculo/avatar. Usar para fotos de perfil e ícones redondos. */
export { default as SkeletonCircle } from "./circle/SkeletonCircle";

/** Pill/badge. Usar para status, tags e contadores. */
export { default as SkeletonBadge } from "./badge/SkeletonBadge";

/**
 * Bloco de N linhas de texto com larguras decrescentes automáticas
 * ou configuração manual por linha.
 */
export { default as SkeletonTextBlock } from "./text/SkeletonTextBlock";

/**
 * N linhas iguais empilhadas — para listas e tabelas.
 */
export { default as SkeletonStack } from "./stack/SkeletonStack";

/**
 * Linha horizontal: avatar + linhas de texto + ação lateral opcional.
 */
export { default as SkeletonAvatarRow } from "./row/SkeletonAvatarRow";

/**
 * Wrapper de card: border, border-radius e overflow padronizados.
 * Use para envolver qualquer composição dentro de um card.
 */
export { default as SkeletonCard } from "./card/SkeletonCard";

/**
 * Card com área de imagem + área de conteúdo.
 * Orientação "vertical" (imagem no topo) ou "horizontal" (imagem à esquerda).
 */
export { default as SkeletonImageCard } from "./card/SkeletonImageCard";

/**
 * Card com header (título + badge opcional) e corpo configurável.
 */
export { default as SkeletonSection } from "./section/SkeletonSection";

/**
 * Grid responsivo de N cards.
 */
export { default as SkeletonCardGrid } from "./grid/SkeletonCardGrid";

/**
 * Lista vertical de N cards.
 */
export { default as SkeletonCardList } from "./list/SkeletonCardList";

/**
 * Overlay de skeleton sobre conteúdo real (esconde com visibility enquanto carrega).
 */
export { default as BaseSkeletonContainer } from "./container/BaseSkeletonContainer";


export { default as SkeletonTabBar } from "./tab-bar/SkeletonTabBar";

/**
 * Grid de stat cards em skeleton (mesmo layout do StatCardGrid).
 */
export { default as SkeletonStatCardGrid } from "./stats/SkeletonStatCardGrid";

/**
 * Skeleton base de página (stats + blocos + lista/grid) para o carregamento
 * inicial dos dados básicos. Usar com `useInitialLoading`.
 */
export { default as PageSkeleton } from "./page/PageSkeleton";
