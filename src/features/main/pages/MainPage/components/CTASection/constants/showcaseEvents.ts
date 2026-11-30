import type { ShowcaseEvent } from "../components/EventMarquee/types";

export const SHOWCASE_LIMIT = 12;
export const SHOWCASE_SLOTS_PER_ROW = 8;
export const SHOWCASE_TONES = 6;

// Fallback quando a API vem vazia ou falha: capas em degradê (sem asset)
export const SHOWCASE_MOCK: ShowcaseEvent[] = [
  `Feira de Ciências ${new Date().getFullYear()}`,
  "Hackathon de Inovação",
  "Mostra de TCC: Engenharia",
  "Feira de Robótica",
  "Semana de Ciência e Tecnologia",
  "Seminário de Iniciação Científica",
  "Feira de Empreendedorismo",
  "Hackathon de Sustentabilidade",
  "Mostra de Projetos Integradores",
  "Congresso de Saúde",
].map((name, index) => ({ id: `mock-${index}`, name, imageUrl: null, slug: null }));
