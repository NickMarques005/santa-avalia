import { useEffect, useState } from "react";
import type { LazyLottieAnimationMeta } from "@/shared/types/ui/animation.types";

// Um load por animação no app inteiro: a segunda vez já sai do cache.
const cache = new Map<LazyLottieAnimationMeta, Promise<object>>();
const loaded = new Map<LazyLottieAnimationMeta, object>();

/** Começa a baixar a animação (ex.: antes de abrir o toast) e devolve a promise compartilhada. */
export function preloadLottieAnimation(meta: LazyLottieAnimationMeta): Promise<object> {
  let promise = cache.get(meta);
  if (!promise) {
    promise = meta.load().then((m) => {
      const data = m.default as object;
      loaded.set(meta, data);
      return data;
    });
    // Falha de rede não deve travar o cache: a próxima chamada tenta de novo.
    promise.catch(() => cache.delete(meta));
    cache.set(meta, promise);
  }
  return promise;
}

/** Dados da animação lazy; `null` enquanto carrega (ou se falhar — quem usa mostra só o fallback). */
export default function useLottieAnimationData(meta: LazyLottieAnimationMeta): object | null {
  const [data, setData] = useState<object | null>(() => loaded.get(meta) ?? null);

  useEffect(() => {
    if (data) return;
    let alive = true;
    preloadLottieAnimation(meta)
      .then((d) => alive && setData(d))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [meta, data]);

  return data;
}
