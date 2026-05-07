import { FormTemplate } from "../types/features/form/form.types";

export const mockTemplateForms: FormTemplate[] = [
  {
    id: "form-temp-001",
    title: "Formulário de Avaliação de Projeto",
    description: "Modelo para avaliação de trabalhos finais.",
    formSnapshotUrl: "https://lh3.googleusercontent.com/rd-d/ALs6j_F4BMzdB-7Yyv_SPxZoxACXYCe2kk79EchUb7G92FcFMa7B-oxUcDUXwvBjPDgMu3LZ8MNfvlFiFdudfCgkwsjddPi9E66m8PEJgDkD0eHnBpdiJVtPwXhFdYZxbff1gisSvRR3-5Knn9yS9P7uf7st0VQgwwhh9KvzEYBYkxzNN3KXmaAJF5_3HErngnaqYkfyJ-oK5Cx44ObgsEgGJNH9I-ZlizQucwirSXNPGJXSEOqmNWKUDUspacbDjW9WLNFtGYdawdOoI3VjxNiyMzHV212Dyc2wlon34_xWagPGKdDHKGMXH929RZlxAkVRMDZSGShtMLpMSIjRy8FF63stOYiMZVWQjP3PTQ08mN7JI7CYo9eLLvfAIO0-NhtZgFTDFYdmEted1fhPK3v2ixXyDYenNAFxDgijehwTl_VZ-Q_Ms0DAqikwBIZ4DDc7C0w5SxHNxPuGOLzqqRiBvrHfeGyRPTxrHte9JWS0pWDr91XwGfSlBi1QA3u5TxulPwt6VcwXWjWuwlnftpvHZPlE0ty1mZvhwww0a8S1AwpD_7Ac8AZ701Riawq3KpYSVTZXQ-ub22VMSh0OL6OFFcg9pInDNb4vz1IgCIBwxJ1Rg1OFCSE6uWZUpzJGhCT9lUSU4eNfbZDLaUUN288WrS2Y1FRE54CL7Je6O76JhEOAVZ9UYX3k340nG5tnkghD9p9b6-Y6n0UQesXIfBtmwFLpzf38qSp81sA8fKKCiAFbD0P8HXJA0a-6RBWKqKcrtXqeu6jrGEIvoQt9XLi6PxbsfVTs1sQkT4GyARAuFdnmihdgtQUVeeGZOQbsYkO0qErJ6yktxgf3AYv1spBv3yP4Y_CfenNTpThVB5CGc_nyOFHox7j2C4yJHwzkyOjY3cle02f8P2-tVoNgmqzKeKNu8P6Ex0LjY-yuVyyaCQwNk85qoa7J7fvNoX5tSDbLS8j3LGOE2sZr2ReNzOcwsor4Dg1UvY1k59DD_17hMU5TqE7zire_HIL5PndloGIlE1nr5wHWIVNf81OluAg9Smjv7g2Mq92ILd9uYDooGfPOEYmMqUKKFJOjHeHaosJhjgCDZhF_YLtPkKGXja0Br7JMvDmzGaiQaPA-NDdr7c4edxqkpPVF5fz97thZ_LAuj1YYXpa5K0GdpUII7WqQwItYT5rFjL3aL3zA=w250-h188-p-k-nu?auditContext=thumbnail", // Exemplo de snapshot de form
    header: {
      title: "Avaliação de Projeto Final",
      description: "Utilize este formulário para avaliar projetos acadêmicos",
    },
    theme: {
      color: "blue",
    },
    sections: [
      {
        id: "sec-001",
        title: "Informações Gerais",
        order: 0,
        content: [
          {
            id: "q-001",
            type: "question",
            order: 0,
            questionType: "short_text",
            question: "Qual o nome do projeto?",
            isRequired: true,
            placeholder: "Digite o nome do projeto",
            activeFeatures: [],
          },
          {
            id: "q-002",
            type: "question",
            order: 1,
            questionType: "long_text",
            question: "Descreva brevemente o objetivo do projeto.",
            isRequired: true,
            placeholder: "Descreva os objetivos principais...",
            activeFeatures: [],
          },
        ],
      },
      {
        id: "sec-002",
        title: "Critérios Técnicos",
        order: 1,
        content: [
          {
            id: "q-003",
            type: "question",
            order: 0,
            questionType: "linear_scale",
            question: "Qualidade técnica do projeto",
            isRequired: true,
            scale: {
              min: 1,
              max: 5,
              minLabel: "Ruim",
              maxLabel: "Excelente",
            },
            activeFeatures: [],
          },
          {
            id: "q-004",
            type: "question",
            order: 1,
            questionType: "multiple_choice",
            question: "O projeto atende aos requisitos mínimos?",
            isRequired: true,
            options: [
              { id: "opt-1", label: "Sim, completamente" },
              { id: "opt-2", label: "Parcialmente" },
              { id: "opt-3", label: "Não atende" },
            ],
            activeFeatures: [],
          },
        ],
      },
      {
        id: "sec-003",
        title: "Avaliação Geral",
        order: 2,
        content: [
          {
            id: "td-001",
            type: "title-description",
            order: 0,
            title: "Avaliação Final",
            description: "Com base nos critérios anteriores, forneça sua avaliação final do projeto.",
            activeFeatures: [],
          },
          {
            id: "q-005",
            type: "question",
            order: 1,
            questionType: "rating",
            question: "Nota geral do projeto",
            isRequired: true,
            scale: {
              max: 5,
              icon: "star",
            },
            activeFeatures: [],
          },
          {
            id: "q-006",
            type: "question",
            order: 2,
            questionType: "long_text",
            question: "Comentários e sugestões de melhoria",
            description: "Forneça feedback construtivo para os alunos",
            isRequired: false,
            activeFeatures: ["description"],
          },
        ],
      },
    ],
    templateAddedBy: {
      id: "user-001",
      name: "Prof. Carlos Silva",
      role: "gerente"
    },
    createdAt: "2025-07-01T14:00:00Z",
    updatedAt: "2025-07-15T10:00:00Z",
  },
  {
    id: "form-temp-002",
    title: "Pesquisa de Clima Organizacional",
    description: "Template para avaliar satisfação e engajamento da equipe.",
    formSnapshotUrl: "https://lh3.googleusercontent.com/rd-d/ALs6j_F4BMzdB-7Yyv_SPxZoxACXYCe2kk79EchUb7G92FcFMa7B-oxUcDUXwvBjPDgMu3LZ8MNfvlFiFdudfCgkwsjddPi9E66m8PEJgDkD0eHnBpdiJVtPwXhFdYZxbff1gisSvRR3-5Knn9yS9P7uf7st0VQgwwhh9KvzEYBYkxzNN3KXmaAJF5_3HErngnaqYkfyJ-oK5Cx44ObgsEgGJNH9I-ZlizQucwirSXNPGJXSEOqmNWKUDUspacbDjW9WLNFtGYdawdOoI3VjxNiyMzHV212Dyc2wlon34_xWagPGKdDHKGMXH929RZlxAkVRMDZSGShtMLpMSIjRy8FF63stOYiMZVWQjP3PTQ08mN7JI7CYo9eLLvfAIO0-NhtZgFTDFYdmEted1fhPK3v2ixXyDYenNAFxDgijehwTl_VZ-Q_Ms0DAqikwBIZ4DDc7C0w5SxHNxPuGOLzqqRiBvrHfeGyRPTxrHte9JWS0pWDr91XwGfSlBi1QA3u5TxulPwt6VcwXWjWuwlnftpvHZPlE0ty1mZvhwww0a8S1AwpD_7Ac8AZ701Riawq3KpYSVTZXQ-ub22VMSh0OL6OFFcg9pInDNb4vz1IgCIBwxJ1Rg1OFCSE6uWZUpzJGhCT9lUSU4eNfbZDLaUUN288WrS2Y1FRE54CL7Je6O76JhEOAVZ9UYX3k340nG5tnkghD9p9b6-Y6n0UQesXIfBtmwFLpzf38qSp81sA8fKKCiAFbD0P8HXJA0a-6RBWKqKcrtXqeu6jrGEIvoQt9XLi6PxbsfVTs1sQkT4GyARAuFdnmihdgtQUVeeGZOQbsYkO0qErJ6yktxgf3AYv1spBv3yP4Y_CfenNTpThVB5CGc_nyOFHox7j2C4yJHwzkyOjY3cle02f8P2-tVoNgmqzKeKNu8P6Ex0LjY-yuVyyaCQwNk85qoa7J7fvNoX5tSDbLS8j3LGOE2sZr2ReNzOcwsor4Dg1UvY1k59DD_17hMU5TqE7zire_HIL5PndloGIlE1nr5wHWIVNf81OluAg9Smjv7g2Mq92ILd9uYDooGfPOEYmMqUKKFJOjHeHaosJhjgCDZhF_YLtPkKGXja0Br7JMvDmzGaiQaPA-NDdr7c4edxqkpPVF5fz97thZ_LAuj1YYXpa5K0GdpUII7WqQwItYT5rFjL3aL3zA=w250-h188-p-k-nu?auditContext=thumbnail", // Exemplo de snapshot de form
    header: {
      title: "Pesquisa de Clima 2025",
      description: "Sua opinião é fundamental para melhorarmos nosso ambiente de trabalho",
      bannerUrl: "https://picsum.photos/seed/climate/1200/300",
    },
    theme: {
      color: "orange",
    },
    sections: [
      {
        id: "sec-001",
        title: "Identificação",
        description: "Informações básicas (opcional manter anônimo)",
        order: 0,
        content: [
          {
            id: "q-001",
            type: "question",
            order: 0,
            questionType: "short_text",
            question: "Nome (opcional)",
            isRequired: false,
            activeFeatures: [],
          },
          {
            id: "q-002",
            type: "question",
            order: 1,
            questionType: "dropdown",
            question: "Departamento",
            isRequired: true,
            placeholder: "Selecione seu departamento",
            options: [
              { id: "opt-1", label: "Tecnologia" },
              { id: "opt-2", label: "Recursos Humanos" },
              { id: "opt-3", label: "Marketing" },
              { id: "opt-4", label: "Financeiro" },
            ],
            activeFeatures: [],
          },
        ],
      },
      {
        id: "sec-002",
        title: "Satisfação Geral",
        order: 1,
        content: [
          {
            id: "q-003",
            type: "question",
            order: 0,
            questionType: "multiple_choice_grid",
            question: "Avalie os seguintes aspectos",
            isRequired: true,
            grid: {
              rows: [
                "Ambiente de trabalho",
                "Comunicação interna",
                "Liderança",
                "Oportunidades de crescimento",
              ],
              cols: ["Insatisfeito", "Neutro", "Satisfeito", "Muito Satisfeito"],
            },
            activeFeatures: [],
          },
        ],
      },
    ],
    templateAddedBy: {
      id: "user-002",
      name: "Ana Paula RH",
      role: "gerente"
    },
    createdAt: "2025-08-10T09:00:00Z",
    updatedAt: "2025-08-20T15:30:00Z",
  },
  {
    id: "form-temp-003",
    title: "Formulário de Contato Simples",
    description: "Template básico para captura de informações de contato.",
    formSnapshotUrl: "https://lh3.googleusercontent.com/rd-d/ALs6j_F4BMzdB-7Yyv_SPxZoxACXYCe2kk79EchUb7G92FcFMa7B-oxUcDUXwvBjPDgMu3LZ8MNfvlFiFdudfCgkwsjddPi9E66m8PEJgDkD0eHnBpdiJVtPwXhFdYZxbff1gisSvRR3-5Knn9yS9P7uf7st0VQgwwhh9KvzEYBYkxzNN3KXmaAJF5_3HErngnaqYkfyJ-oK5Cx44ObgsEgGJNH9I-ZlizQucwirSXNPGJXSEOqmNWKUDUspacbDjW9WLNFtGYdawdOoI3VjxNiyMzHV212Dyc2wlon34_xWagPGKdDHKGMXH929RZlxAkVRMDZSGShtMLpMSIjRy8FF63stOYiMZVWQjP3PTQ08mN7JI7CYo9eLLvfAIO0-NhtZgFTDFYdmEted1fhPK3v2ixXyDYenNAFxDgijehwTl_VZ-Q_Ms0DAqikwBIZ4DDc7C0w5SxHNxPuGOLzqqRiBvrHfeGyRPTxrHte9JWS0pWDr91XwGfSlBi1QA3u5TxulPwt6VcwXWjWuwlnftpvHZPlE0ty1mZvhwww0a8S1AwpD_7Ac8AZ701Riawq3KpYSVTZXQ-ub22VMSh0OL6OFFcg9pInDNb4vz1IgCIBwxJ1Rg1OFCSE6uWZUpzJGhCT9lUSU4eNfbZDLaUUN288WrS2Y1FRE54CL7Je6O76JhEOAVZ9UYX3k340nG5tnkghD9p9b6-Y6n0UQesXIfBtmwFLpzf38qSp81sA8fKKCiAFbD0P8HXJA0a-6RBWKqKcrtXqeu6jrGEIvoQt9XLi6PxbsfVTs1sQkT4GyARAuFdnmihdgtQUVeeGZOQbsYkO0qErJ6yktxgf3AYv1spBv3yP4Y_CfenNTpThVB5CGc_nyOFHox7j2C4yJHwzkyOjY3cle02f8P2-tVoNgmqzKeKNu8P6Ex0LjY-yuVyyaCQwNk85qoa7J7fvNoX5tSDbLS8j3LGOE2sZr2ReNzOcwsor4Dg1UvY1k59DD_17hMU5TqE7zire_HIL5PndloGIlE1nr5wHWIVNf81OluAg9Smjv7g2Mq92ILd9uYDooGfPOEYmMqUKKFJOjHeHaosJhjgCDZhF_YLtPkKGXja0Br7JMvDmzGaiQaPA-NDdr7c4edxqkpPVF5fz97thZ_LAuj1YYXpa5K0GdpUII7WqQwItYT5rFjL3aL3zA=w250-h188-p-k-nu?auditContext=thumbnail",
    header: {
      title: "Entre em Contato",
      description: "Preencha o formulário abaixo e entraremos em contato em breve",
    },
    theme: {
      color: "blue",
    },
    sections: [
      {
        id: "sec-001",
        title: "Suas Informações",
        order: 0,
        content: [
          {
            id: "q-001",
            type: "question",
            order: 0,
            questionType: "short_text",
            question: "Nome completo",
            isRequired: true,
            placeholder: "Digite seu nome",
            activeFeatures: [],
          },
          {
            id: "q-002",
            type: "question",
            order: 1,
            questionType: "email",
            question: "E-mail",
            isRequired: true,
            placeholder: "seu@email.com",
            activeFeatures: [],
          },
          {
            id: "q-003",
            type: "question",
            order: 2,
            questionType: "short_text",
            question: "Telefone",
            isRequired: false,
            placeholder: "(00) 00000-0000",
            activeFeatures: [],
          },
          {
            id: "q-004",
            type: "question",
            order: 3,
            questionType: "long_text",
            question: "Mensagem",
            isRequired: true,
            placeholder: "Digite sua mensagem...",
            activeFeatures: [],
          },
        ],
      },
    ],
    templateAddedBy: {
      id: "user-003",
      name: "Sistema",
      role: "administrador"
    },
    createdAt: "2025-06-15T10:00:00Z",
    updatedAt: "2025-06-15T10:00:00Z",
  },
  {
    id: "form-temp-004",
    title: "Pesquisa de Satisfação NPS",
    description: "Template para medir a satisfação do cliente usando metodologia NPS.",
    formSnapshotUrl: "https://lh3.googleusercontent.com/rd-d/ALs6j_F4BMzdB-7Yyv_SPxZoxACXYCe2kk79EchUb7G92FcFMa7B-oxUcDUXwvBjPDgMu3LZ8MNfvlFiFdudfCgkwsjddPi9E66m8PEJgDkD0eHnBpdiJVtPwXhFdYZxbff1gisSvRR3-5Knn9yS9P7uf7st0VQgwwhh9KvzEYBYkxzNN3KXmaAJF5_3HErngnaqYkfyJ-oK5Cx44ObgsEgGJNH9I-ZlizQucwirSXNPGJXSEOqmNWKUDUspacbDjW9WLNFtGYdawdOoI3VjxNiyMzHV212Dyc2wlon34_xWagPGKdDHKGMXH929RZlxAkVRMDZSGShtMLpMSIjRy8FF63stOYiMZVWQjP3PTQ08mN7JI7CYo9eLLvfAIO0-NhtZgFTDFYdmEted1fhPK3v2ixXyDYenNAFxDgijehwTl_VZ-Q_Ms0DAqikwBIZ4DDc7C0w5SxHNxPuGOLzqqRiBvrHfeGyRPTxrHte9JWS0pWDr91XwGfSlBi1QA3u5TxulPwt6VcwXWjWuwlnftpvHZPlE0ty1mZvhwww0a8S1AwpD_7Ac8AZ701Riawq3KpYSVTZXQ-ub22VMSh0OL6OFFcg9pInDNb4vz1IgCIBwxJ1Rg1OFCSE6uWZUpzJGhCT9lUSU4eNfbZDLaUUN288WrS2Y1FRE54CL7Je6O76JhEOAVZ9UYX3k340nG5tnkghD9p9b6-Y6n0UQesXIfBtmwFLpzf38qSp81sA8fKKCiAFbD0P8HXJA0a-6RBWKqKcrtXqeu6jrGEIvoQt9XLi6PxbsfVTs1sQkT4GyARAuFdnmihdgtQUVeeGZOQbsYkO0qErJ6yktxgf3AYv1spBv3yP4Y_CfenNTpThVB5CGc_nyOFHox7j2C4yJHwzkyOjY3cle02f8P2-tVoNgmqzKeKNu8P6Ex0LjY-yuVyyaCQwNk85qoa7J7fvNoX5tSDbLS8j3LGOE2sZr2ReNzOcwsor4Dg1UvY1k59DD_17hMU5TqE7zire_HIL5PndloGIlE1nr5wHWIVNf81OluAg9Smjv7g2Mq92ILd9uYDooGfPOEYmMqUKKFJOjHeHaosJhjgCDZhF_YLtPkKGXja0Br7JMvDmzGaiQaPA-NDdr7c4edxqkpPVF5fz97thZ_LAuj1YYXpa5K0GdpUII7WqQwItYT5rFjL3aL3zA=w250-h188-p-k-nu?auditContext=thumbnail",
    header: {
      title: "Pesquisa de Satisfação",
      description: "Sua opinião é muito importante para nós!",
    },
    theme: {
      color: "purple",
    },
    sections: [
      {
        id: "sec-001",
        title: "Avaliação",
        order: 0,
        content: [
          {
            id: "q-001",
            type: "question",
            order: 0,
            questionType: "linear_scale",
            question: "Em uma escala de 0 a 10, qual a probabilidade de você recomendar nosso produto/serviço?",
            isRequired: true,
            scale: {
              min: 0,
              max: 10,
              minLabel: "Nada provável",
              maxLabel: "Muito provável",
            },
            activeFeatures: [],
          },
          {
            id: "q-002",
            type: "question",
            order: 1,
            questionType: "long_text",
            question: "O que motivou sua resposta?",
            isRequired: false,
            placeholder: "Compartilhe sua experiência...",
            activeFeatures: [],
          },
        ],
      },
    ],
    templateAddedBy: {
      id: "user-004",
      name: "Mariana Santos",
      role: "gerente"
    },
    createdAt: "2025-08-01T11:00:00Z",
    updatedAt: "2025-08-05T14:20:00Z",
  },
];