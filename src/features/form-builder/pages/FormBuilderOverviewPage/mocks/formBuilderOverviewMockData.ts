import { EditFormTemplateItem } from "@/features/templates/types/template-form.types";
import {
  FormBuilderBannerStats,
  FormBuilderDraftItem,
} from "../types/form-builder-overview.types";

const daysAgo = (n: number) =>
  new Date(Date.now() - n * 86_400_000).toISOString();
const hoursAgo = (n: number) =>
  new Date(Date.now() - n * 3_600_000).toISOString();

export const mockFormBuilderStats: FormBuilderBannerStats = {
  buildingNowCount: 3,
  buildingNowTrend: {
    direction: "up",
    tone: "positive",
    label: "+2 vs. média do dia",
  },

  openDraftsCount: 8,
  openDraftsTrend: {
    direction: "down",
    tone: "positive",
    label: "12% a menos que semana passada",
  },

  popularTemplatesThisWeekCount: 5,
  popularTemplatesTrend: {
    direction: "up",
    tone: "positive",
    label: "+18% de uso essa semana",
  },
};

export const mockFormBuilderDrafts: FormBuilderDraftItem[] = [
  {
    id: "d-01",
    title: "Avaliação de Projeto Final",
    status: "draft",
    updatedAt: hoursAgo(2),
    sectionsCount: 3,
    fieldCount: 14,
  },
  {
    id: "d-02",
    title: "Feedback do Evento de Treinamento de Avaliadores - Parte 1",
    status: "draft",
    updatedAt: hoursAgo(5),
    sectionsCount: 2,
    fieldCount: 7,
    formSnapshotUrl: "https://lh3.googleusercontent.com/rd-d/ALs6j_F4BMzdB-7Yyv_SPxZoxACXYCe2kk79EchUb7G92FcFMa7B-oxUcDUXwvBjPDgMu3LZ8MNfvlFiFdudfCgkwsjddPi9E66m8PEJgDkD0eHnBpdiJVtPwXhFdYZxbff1gisSvRR3-5Knn9yS9P7uf7st0VQgwwhh9KvzEYBYkxzNN3KXmaAJF5_3HErngnaqYkfyJ-oK5Cx44ObgsEgGJNH9I-ZlizQucwirSXNPGJXSEOqmNWKUDUspacbDjW9WLNFtGYdawdOoI3VjxNiyMzHV212Dyc2wlon34_xWagPGKdDHKGMXH929RZlxAkVRMDZSGShtMLpMSIjRy8FF63stOYiMZVWQjP3PTQ08mN7JI7CYo9eLLvfAIO0-NhtZgFTDFYdmEted1fhPK3v2ixXyDYenNAFxDgijehwTl_VZ-Q_Ms0DAqikwBIZ4DDc7C0w5SxHNxPuGOLzqqRiBvrHfeGyRPTxrHte9JWS0pWDr91XwGfSlBi1QA3u5TxulPwt6VcwXWjWuwlnftpvHZPlE0ty1mZvhwww0a8S1AwpD_7Ac8AZ701Riawq3KpYSVTZXQ-ub22VMSh0OL6OFFcg9pInDNb4vz1IgCIBwxJ1Rg1OFCSE6uWZUpzJGhCT9lUSU4eNfbZDLaUUN288WrS2Y1FRE54CL7Je6O76JhEOAVZ9UYX3k340nG5tnkghD9p9b6-Y6n0UQesXIfBtmwFLpzf38qSp81sA8fKKCiAFbD0P8HXJA0a-6RBWKqKcrtXqeu6jrGEIvoQt9XLi6PxbsfVTs1sQkT4GyARAuFdnmihdgtQUVeeGZOQbsYkO0qErJ6yktxgf3AYv1spBv3yP4Y_CfenNTpThVB5CGc_nyOFHox7j2C4yJHwzkyOjY3cle02f8P2-tVoNgmqzKeKNu8P6Ex0LjY-yuVyyaCQwNk85qoa7J7fvNoX5tSDbLS8j3LGOE2sZr2ReNzOcwsor4Dg1UvY1k59DD_17hMU5TqE7zire_HIL5PndloGIlE1nr5wHWIVNf81OluAg9Smjv7g2Mq92ILd9uYDooGfPOEYmMqUKKFJOjHeHaosJhjgCDZhF_YLtPkKGXja0Br7JMvDmzGaiQaPA-NDdr7c4edxqkpPVF5fz97thZ_LAuj1YYXpa5K0GdpUII7WqQwItYT5rFjL3aL3zA=w250-h188-p-k-nu?auditContext=thumbnail", // Exemplo de snapshot de form
  },
  {
    id: "d-03",
    title: "Checklist Técnico",
    status: "draft",
    updatedAt: daysAgo(1),
    sectionsCount: 3,
    fieldCount: 11,
  },
];

export const mockFormBuilderTemplates: EditFormTemplateItem[] = [
  {
    id: "t-01",
    title: "Avaliação de TCC com Rubrica Completa (2024)",
    description: "Rubrica completa pra bancas de TCC, com pesos por critério.",
    sectionsCount: 5,
    fieldCount: 22,
    templateAddedBy: { id: "u1", name: "Fernanda Alves de Oliveira Tavares", role: "gerente" },
    usageCount: 128,
    createdAt: daysAgo(120),
  },
  {
    id: "t-02",
    title: "Feira de Ciências - Avaliação de Projeto Final (2024)",
    description:
      "Template padrão pra avaliação de projetos de feira científica.",
    sectionsCount: 4,
    fieldCount: 16,
    templateAddedBy: { id: "u2", name: "Carlos Menezes Farias", role: "gerente" },
    usageCount: 96,
    createdAt: daysAgo(90),
    formSnapshotUrl:
      "https://lh3.googleusercontent.com/rd-d/ALs6j_F4BMzdB-7Yyv_SPxZoxACXYCe2kk79EchUb7G92FcFMa7B-oxUcDUXwvBjPDgMu3LZ8MNfvlFiFdudfCgkwsjddPi9E66m8PEJgDkD0eHnBpdiJVtPwXhFdYZxbff1gisSvRR3-5Knn9yS9P7uf7st0VQgwwhh9KvzEYBYkxzNN3KXmaAJF5_3HErngnaqYkfyJ-oK5Cx44ObgsEgGJNH9I-ZlizQucwirSXNPGJXSEOqmNWKUDUspacbDjW9WLNFtGYdawdOoI3VjxNiyMzHV212Dyc2wlon34_xWagPGKdDHKGMXH929RZlxAkVRMDZSGShtMLpMSIjRy8FF63stOYiMZVWQjP3PTQ08mN7JI7CYo9eLLvfAIO0-NhtZgFTDFYdmEted1fhPK3v2ixXyDYenNAFxDgijehwTl_VZ-Q_Ms0DAqikwBIZ4DDc7C0w5SxHNxPuGOLzqqRiBvrHfeGyRPTxrHte9JWS0pWDr91XwGfSlBi1QA3u5TxulPwt6VcwXWjWuwlnftpvHZPlE0ty1mZvhwww0a8S1AwpD_7Ac8AZ701Riawq3KpYSVTZXQ-ub22VMSh0OL6OFFcg9pInDNb4vz1IgCIBwxJ1Rg1OFCSE6uWZUpzJGhCT9lUSU4eNfbZDLaUUN288WrS2Y1FRE54CL7Je6O76JhEOAVZ9UYX3k340nG5tnkghD9p9b6-Y6n0UQesXIfBtmwFLpzf38qSp81sA8fKKCiAFbD0P8HXJA0a-6RBWKqKcrtXqeu6jrGEIvoQt9XLi6PxbsfVTs1sQkT4GyARAuFdnmihdgtQUVeeGZOQbsYkO0qErJ6yktxgf3AYv1spBv3yP4Y_CfenNTpThVB5CGc_nyOFHox7j2C4yJHwzkyOjY3cle02f8P2-tVoNgmqzKeKNu8P6Ex0LjY-yuVyyaCQwNk85qoa7J7fvNoX5tSDbLS8j3LGOE2sZr2ReNzOcwsor4Dg1UvY1k59DD_17hMU5TqE7zire_HIL5PndloGIlE1nr5wHWIVNf81OluAg9Smjv7g2Mq92ILd9uYDooGfPOEYmMqUKKFJOjHeHaosJhjgCDZhF_YLtPkKGXja0Br7JMvDmzGaiQaPA-NDdr7c4edxqkpPVF5fz97thZ_LAuj1YYXpa5K0GdpUII7WqQwItYT5rFjL3aL3zA=w250-h188-p-k-nu?auditContext=thumbnail", // Exemplo de snapshot de form
  },
  {
    id: "t-03",
    title: "Pesquisa de Satisfação de Participantes de Evento (2024)",
    description: "Formulário curto pra medir satisfação de participantes.",
    sectionsCount: 1,
    fieldCount: 5,
    templateAddedBy: { id: "u3", name: "Bianca Torres de Almeida", role: "gerente" },
    usageCount: 74,
    createdAt: daysAgo(60),
  },
  {
    id: "t-04",
    title: "Formulário de Checklist de Segurança para Avaliações Práticas de Laboratórios",
    description:
      "Verificação de itens obrigatórios antes de avaliações práticas.",
    sectionsCount: 2,
    fieldCount: 9,
    templateAddedBy: {
      id: "u4",
      name: "Rafael Nogueira da Silva",
      role: "administrador",
    },
    usageCount: 41,
    createdAt: daysAgo(30),
  },
];
