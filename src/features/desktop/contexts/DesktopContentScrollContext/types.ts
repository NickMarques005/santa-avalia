export interface DesktopContentScrollContextType {
  // true = a página atual da rota Desktop controla seu próprio scroll
  // interno (wrapper height:100% + região própria com overflow:auto) — o
  // `.desktopContent` do DesktopLayout não deve reservar o gutter do
  // scrollbar-gutter:stable nem rolar por conta própria nesse caso.
  // Default (false) mantém o comportamento atual, usado pela maioria das
  // páginas Desktop (conteúdo em fluxo normal, que pode crescer além da
  // viewport e depende do próprio desktopContent pra rolar).
  ownsScroll: boolean;
  setOwnsScroll: (value: boolean) => void;
}
