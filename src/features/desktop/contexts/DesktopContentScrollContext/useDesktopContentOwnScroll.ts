import { useEffect } from "react";
import { useDesktopContentScroll } from "./useDesktopContentScroll";

// Chamado por uma página de rota Desktop que controla seu próprio scroll
// interno (ex: FormTemplateDetailsPage — wrapper height:100% + header
// sticky + região própria com overflow:auto) pra tirar o `.desktopContent`
// do DesktopLayout do papel de scroll container nela: sem isso, o
// scrollbar-gutter:stable do desktopContent reserva uma faixa vazia no
// canto direito mesmo a página nunca deixando o desktopContent
// transbordar. Restaura o default (desktopContent volta a reservar
// gutter/rolar) no unmount, pra não vazar pra outras páginas da mesma rota
// Desktop.
export function useDesktopContentOwnScroll() {
  const { setOwnsScroll } = useDesktopContentScroll();

  useEffect(() => {
    setOwnsScroll(true);
    return () => setOwnsScroll(false);
  }, [setOwnsScroll]);
}

export default useDesktopContentOwnScroll;
