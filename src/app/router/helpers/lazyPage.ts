import type { ComponentType, ReactNode } from "react";
import type { LazyRouteFunction, RouteObject } from "react-router-dom";

interface LazyPageOptions<M, K extends keyof M> {
  /** Export do módulo usado como componente (padrão `default`). */
  exportName?: K;
  /** Monta o element da rota com o componente carregado — para guard/provider em volta ou props fixas. */
  render?: (Page: M[K]) => ReactNode;
}

/**
 * Rota com componente lazy pelo próprio router (`route.lazy`). O módulo é baixado durante a navegação, junto com o
 * das outras rotas da URL e antes de trocar a tela: a página atual fica visível com a barra de progresso do topo e
 * a nova entra já carregada. Com `React.lazy` no `element`, a página só baixaria ao renderizar — e quando uma
 * Structure ou guard libera o conteúdo depois de buscar dados, isso cai fora da transição e suspende o app inteiro.
 */
export function lazyPage<M extends Record<string, unknown>, K extends keyof M = "default">(
  load: () => Promise<M>,
  options: LazyPageOptions<M, K> = {},
): LazyRouteFunction<RouteObject> {
  return async () => {
    const Page = (await load())[options.exportName ?? ("default" as K)];
    return options.render ? { element: options.render(Page) } : { Component: Page as ComponentType };
  };
}
