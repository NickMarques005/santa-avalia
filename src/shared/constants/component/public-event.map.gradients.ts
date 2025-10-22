export interface PublicEventGradient {
  key: string;
  name: string;
  background: string; // gradiente base (sólido/transparência conforme desejar)
  border: string;     // cor para borda/outline
  titleColor: string; // cor aplicada ao título do card
}

export const COMPLETED_GRADIENT: PublicEventGradient = {
  key: "gradient-completd",
  background: "linear-gradient(135deg, #b13a4cff 0%, #64133cff 100%)",
  name: "Completed",
  border: "#7a1216",
  titleColor: "#3a0d0d",
};

export const PUBLIC_EVENT_GRADIENTS: PublicEventGradient[] = [
  {
    key: "gradient-red-rose",
    name: "Red / Rose",
    background: "linear-gradient(135deg, #891835ff 0%, #ff8ea2 100%)",
    border: "#be123c",
    titleColor: "#5f1218",
  },
  {
    key: "gradient-crimson",
    name: "Crimson / Wine",
    background: "linear-gradient(135deg, #963131ff 0%, #ff7a7a 100%)",
    border: "#8b1220",
    titleColor: "#5a0f14",
  },
  {
    key: "gradient-blue-deep",
    name: "Blue / Deep",
    background: "linear-gradient(135deg, #2a407bff 0%, #5ea0ff 100%)",
    border: "#1e3a8a",
    titleColor: "#0b2546",
  },
  {
    key: "gradient-blue-sky",
    name: "Blue / Sky",
    background: "linear-gradient(135deg, #217097ff 0%, #8fd7ff 100%)",
    border: "#0369a1",
    titleColor: "#073e58",
  },
  {
    key: "gradient-violet",
    name: "Violet / Purple",
    background: "linear-gradient(135deg, #6235b0ff 0%, #cbb7ff 100%)",
    border: "#5b21b6",
    titleColor: "#3a0f6a",
  },
  {
    key: "gradient-orange",
    name: "Orange / Warm",
    background: "linear-gradient(135deg, #b6531dff 0%, #ffd0a3 100%)",
    border: "#c2410c",
    titleColor: "#6b2b10",
  },
];

export const PublicEventGradientLength = PUBLIC_EVENT_GRADIENTS.length;