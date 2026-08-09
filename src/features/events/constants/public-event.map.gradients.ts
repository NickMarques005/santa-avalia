export interface PublicEventGradient {
  key: string;
  name: string;
  background: string; // gradiente base (sólido/transparência conforme desejar)
  border: string;     // cor para borda/outline
  titleColor: string; // cor aplicada ao título do card
}

export const COMPLETED_GRADIENT: PublicEventGradient = {
  key: "gradient-completd",
  background: "linear-gradient(135deg, #b13a4cff 0%, #933f69ff 100%)",
  name: "Completed",
  border: "#7a1216",
  titleColor: "#942222ff",
};

export const PUBLIC_EVENT_GRADIENTS: PublicEventGradient[] = [
  {
    key: "gradient-blue-royal",
    name: "Blue / Royal",
    background: "linear-gradient(135deg, #6075abff 0%, #1e3a8aff 100%)",
    border: "#152a66",
    titleColor: "#2752a1ff",
  },
  {
    key: "gradient-red-warm",
    name: "Red / Warm",
    background: "linear-gradient(135deg, #dc7069ff 0%, #c03346ff 100%)",
    border: "#9b1f1f",
    titleColor: "#9e282aff",
  },
  {
    key: "gradient-wine-deep",
    name: "Wine / Deep",
    background: "linear-gradient(135deg, #b75a5aff 0%, #7a1a2bff 100%)",
    border: "#5a0f19",
    titleColor: "#a52f35ff",
  },
];

export const PublicEventGradientLength = PUBLIC_EVENT_GRADIENTS.length;