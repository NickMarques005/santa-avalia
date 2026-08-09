
// Funções puras de navegação via browser — sem dependência de react-router.
// Podem ser chamadas de qualquer lugar, inclusive fora da árvore do Router.

export const hardNavigateTo = (url: string) => {
  window.location.href = url;
};

export const openInNewTab = (url: string, newTab = true) => {
  if (newTab) {
    window.open(url, "_blank", "noopener,noreferrer");
  } else {
    window.location.href = url;
  }
};