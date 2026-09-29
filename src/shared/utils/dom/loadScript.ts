// Primeiro utilitário de carregamento dinâmico de script deste repo — não
// existia nenhum antes (usado pelos hooks de Google Identity Services e
// Google Picker). Deduplicado por src: chamar duas vezes com o mesmo src
// devolve a mesma Promise, nunca injeta a tag duas vezes.
const inFlight = new Map<string, Promise<void>>();

export function loadScript(src: string): Promise<void> {
  if (!inFlight.has(src)) {
    const promise = new Promise<void>((resolve, reject) => {
      if (document.querySelector(`script[src="${src}"]`)) {
        resolve();
        return;
      }

      const script = document.createElement("script");
      script.src = src;
      script.async = true;
      script.onload = () => resolve();
      script.onerror = () => reject(new Error(`Falha ao carregar script: ${src}`));
      document.head.appendChild(script);
    });

    inFlight.set(src, promise);
  }

  return inFlight.get(src)!;
}
