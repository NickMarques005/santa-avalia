import { isValidElement, ReactNode, useEffect, useState } from "react";

// Última altura medida de um item real, por skeleton (tipo + props, ex.
// `kind`). Sobrevive à navegação entre páginas: a próxima vez que a lista
// carregar, o skeleton já nasce com a altura do item que ele simula.
const heightBySkeleton = new Map<string, number>();
const typeIds = new WeakMap<object, number>();
let nextTypeId = 0;

const skeletonKey = (skeleton: ReactNode | ((index: number) => ReactNode)) => {
  if (!isValidElement(skeleton) || typeof skeleton.type === "string") return undefined;
  const type = skeleton.type as object;
  if (!typeIds.has(type)) typeIds.set(type, nextTypeId++);
  return `${typeIds.get(type)}|${JSON.stringify(skeleton.props)}`;
};

/**
 * Mede o primeiro item real de um grid/lista e devolve essa altura pra travar
 * os skeletons. `measureRef` vai no wrapper do primeiro item.
 */
export function useSkeletonItemHeight(skeleton: ReactNode | ((index: number) => ReactNode)) {
  const key = skeletonKey(skeleton);
  const [height, setHeight] = useState<number | undefined>(() =>
    key ? heightBySkeleton.get(key) : undefined,
  );
  const [el, measureRef] = useState<HTMLElement | null>(null);

  useEffect(() => {
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(([entry]) => {
      const h = Math.round(entry.borderBoxSize?.[0]?.blockSize ?? entry.contentRect.height);
      if (h <= 0) return;
      if (key) heightBySkeleton.set(key, h);
      setHeight(h);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [el, key]);

  return { height, measureRef };
}
