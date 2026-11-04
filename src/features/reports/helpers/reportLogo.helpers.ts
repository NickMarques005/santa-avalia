// Logo dos relatórios na UI: três modos por nível (herdar → própria → sem logo). O servidor guarda `logoImageId`
// (asset `report-logo`) + `showLogo`; `logoUrl` é só a URL de entrega que ele devolve.
export type ReportLogoMode = "inherit" | "custom" | "none";

export interface ReportLogoValue {
  mode: ReportLogoMode;
  imageId?: string | null;
  url?: string | null;
}

interface LogoAppearanceFields {
  logoImageId?: string | null;
  logoUrl?: string | null;
  showLogo?: boolean | null;
}

export const logoValueFromAppearance = (appearance?: LogoAppearanceFields | null): ReportLogoValue => {
  if (appearance?.showLogo === false) return { mode: "none" };
  if (appearance?.logoImageId) return { mode: "custom", imageId: appearance.logoImageId, url: appearance.logoUrl };
  return { mode: "inherit" };
};

// `cleared` é o valor de "sem valor": `null` no PATCH das configs do evento (o merge só limpa com null) e
// `undefined` no rascunho do relatório (o campo some do pedido).
export const appearancePatchFromLogoValue = <C extends null | undefined>(value: ReportLogoValue, cleared: C) => {
  switch (value.mode) {
    case "custom":
      return { logoImageId: value.imageId ?? cleared, logoUrl: value.url ?? cleared, showLogo: cleared };
    case "none":
      return { logoImageId: cleared, logoUrl: cleared, showLogo: false as const };
    default:
      return { logoImageId: cleared, logoUrl: cleared, showLogo: cleared };
  }
};
