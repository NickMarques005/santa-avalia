import {
  DocItem,
  DocSection,
} from "@/features/documentation/types/documentation.types";

// Para adicionar um novo tópico:
//   1. Crie o arquivo .md em src/docs/<caminho>.md
//   2. Adicione a entrada abaixo com slug e file correspondentes
//   3. Pronto — rota, sidebar e breadcrumb gerados automaticamente.

export const docConfig: DocSection[] = [
  // Início
  {
    title: "Início",
    items: [
      { title: "Visão Geral", slug: "overview", file: "overview" },
      {
        title: "Primeiros Passos",
        slug: "primeiros-passos",
        file: "primeiros-passos",
      },
    ],
  },

  // Conta e Acesso
  {
    title: "Conta e Acesso",
    items: [
      { title: "Cadastro e Acesso", slug: "conta/acesso", file: "conta/acesso" },
      { title: "Configurações da Conta", slug: "conta/configuracoes", file: "conta/configuracoes" },
      { title: "Perfil Público", slug: "conta/perfil-publico", file: "conta/perfil-publico" },
    ],
  },

  // Eventos
  {
    title: "Eventos",
    items: [
      {
        title: "Introdução a Eventos",
        slug: "eventos/introducao",
        file: "eventos/introducao",
        children: [
          {
            title: "Hierarquia do Evento",
            slug: "eventos/introducao/hierarquia",
            file: "eventos/introducao/hierarquia",
          },
          {
            title: "Membros e Convites",
            slug: "eventos/introducao/colaboradores",
            file: "eventos/introducao/colaboradores",
          },
          {
            title: "Tarefas",
            slug: "eventos/introducao/tarefas",
            file: "eventos/introducao/tarefas",
          },
          {
            title: "Atividades do Evento",
            slug: "eventos/introducao/atividades",
            file: "eventos/introducao/atividades",
          },
          {
            title: "Checklist e Marcos",
            slug: "eventos/introducao/progresso",
            file: "eventos/introducao/progresso",
          },
        ],
      },

      {
        title: "Criação de Evento",
        slug: "eventos/criacao",
        file: "eventos/criacao",
        children: [
          {
            title: "Disciplinas e Projetos",
            slug: "eventos/criacao/disciplinas-projetos",
            file: "eventos/criacao/disciplinas-projetos",
          },

          {
            title: "Importar via CSV",
            slug: "eventos/criacao/importacao-csv",
            file: "eventos/criacao/importacao-csv",
          },

          {
            title: "Formulários do Evento",
            slug: "eventos/criacao/formularios",
            file: "eventos/criacao/formularios",
          },
        ],
      },

      {
        title: "Editor do Evento",
        slug: "eventos/editor",
        file: "eventos/editor",
      },

      {
        title: "Recursos do Evento",
        slug: "eventos/recursos",
        file: "eventos/recursos",
      },

      {
        title: "Agendamento",
        slug: "eventos/agendamento",
        file: "eventos/agendamento",
      },

      {
        title: "Configurações do Evento",
        slug: "eventos/configuracoes",
        file: "eventos/configuracoes",
      },

      {
        title: "Publicação e Gestão do Evento",
        slug: "eventos/gestao",
        file: "eventos/gestao",
      },

      {
        title: "Acompanhamento ao Vivo",
        slug: "eventos/ao-vivo",
        file: "eventos/ao-vivo",
      },

      {
        title: "Avaliações durante o Evento",
        slug: "eventos/avaliacoes-evento",
        file: "eventos/avaliacoes-evento",
      },

      {
        title: "Imprevistos durante o Evento",
        slug: "eventos/imprevistos",
        file: "eventos/imprevistos",
      },

      {
        title: "Encerramento",
        slug: "eventos/encerramento",
        file: "eventos/encerramento",
      },
    ],
  },

  // Projetos
  {
    title: "Projetos",
    items: [
      {
        title: "Introdução a Projetos",
        slug: "projetos/introducao",
        file: "projetos/introducao",
      },

      {
        title: "Submissão de Projetos",
        slug: "projetos/submissao",
        file: "projetos/submissao",
      },

      {
        title: "Equipe do Projeto",
        slug: "projetos/equipe",
        file: "projetos/equipe",
      },

      {
        title: "Disciplinas do Projeto",
        slug: "projetos/disciplinas",
        file: "projetos/disciplinas",
      },

      {
        title: "Acompanhamento",
        slug: "projetos/acompanhamento",
        file: "projetos/acompanhamento",
      },
    ],
  },

  // Form Builder
  {
    title: "Form Builder",
    items: [
      {
        title: "Introdução ao Form Builder",
        slug: "form-builder/introducao",
        file: "form-builder/introducao",
      },

      {
        title: "Tipos de Campo",
        slug: "form-builder/tipos-campo",
        file: "form-builder/tipos-campo",
      },

      {
        title: "Construindo um Formulário",
        slug: "form-builder/construindo",
        file: "form-builder/construindo",
      },

      { title: "Lógica Condicional", slug: "form-builder/logica-condicional", file: "form-builder/logica-condicional" },
      { title: "Validação de Respostas", slug: "form-builder/validacao", file: "form-builder/validacao" },
      { title: "Pontuação e Pesos", slug: "form-builder/pontuacao", file: "form-builder/pontuacao" },
      { title: "Configurações do Formulário", slug: "form-builder/configuracoes", file: "form-builder/configuracoes" },
      { title: "Anexos e Vídeo", slug: "form-builder/anexos", file: "form-builder/anexos" },
      { title: "Publicação e Ciclo de Vida", slug: "form-builder/publicacao", file: "form-builder/publicacao" },

      {
        title: "Tema e Aparência",
        slug: "form-builder/tema",
        file: "form-builder/tema",
      },

      {
        title: "Preview do Formulário",
        slug: "form-builder/preview",
        file: "form-builder/preview",
      },

      {
        title: "Google Forms",
        slug: "form-builder/google-forms",
        file: "form-builder/google-forms",
        children: [
          {
            title: "Importar do Google Forms",
            slug: "form-builder/google-forms/importacao",
            file: "form-builder/google-forms/importacao",
          },
          {
            title: "Exportar para o Google Forms",
            slug: "form-builder/google-forms/exportacao",
            file: "form-builder/google-forms/exportacao",
          },
        ],
      },

      {
        title: "Histórico de Versões",
        slug: "form-builder/historico",
        file: "form-builder/historico",
      },
    ],
  },

  // Avaliações
  {
    title: "Avaliações",
    items: [
      {
        title: "Introdução às Avaliações",
        slug: "avaliacoes/introducao",
        file: "avaliacoes/introducao",
      },

      {
        title: "Como Avaliar um Projeto",
        slug: "avaliacoes/como-avaliar",
        file: "avaliacoes/como-avaliar",
      },

      {
        title: "Vínculos de Avaliação",
        slug: "avaliacoes/vinculos",
        file: "avaliacoes/vinculos",
      },

      {
        title: "Acompanhamento em Tempo Real",
        slug: "avaliacoes/acompanhamento",
        file: "avaliacoes/acompanhamento",
      },
    ],
  },

  // Relatórios
  {
    title: "Relatórios",
    items: [
      {
        title: "Introdução aos Relatórios",
        slug: "relatorios/introducao",
        file: "relatorios/introducao",
      },

      {
        title: "Relatório de Projeto",
        slug: "relatorios/projetos",
        file: "relatorios/projetos",
      },
      {
        title: "Relatório de Avaliação",
        slug: "relatorios/avaliacoes",
        file: "relatorios/avaliacoes",
      },

      {
        title: "Relatório do Evento e Comparativo",
        slug: "relatorios/desempenho",
        file: "relatorios/desempenho",
      },
      {
        title: "Relatórios de Apresentação",
        slug: "relatorios/apresentacoes",
        file: "relatorios/apresentacoes",
      },

      {
        title: "Exportação de Dados",
        slug: "relatorios/exportacao",
        file: "relatorios/exportacao",
      },

      {
        title: "Personalização",
        slug: "relatorios/personalizacao",
        file: "relatorios/personalizacao",
      },
      {
        title: "Templates",
        slug: "relatorios/templates",
        file: "relatorios/templates",
      },
    ],
  },

  // Perfis e Permissões
  {
    title: "Perfis e Permissões",
    items: [
      {
        title: "Tipos de Usuário",
        slug: "perfis-permissoes/introducao",
        file: "perfis-permissoes/introducao",
      },

      {
        title: "Avaliador",
        slug: "perfis-permissoes/avaliador",
        file: "perfis-permissoes/avaliador",
      },

      {
        title: "Gerente",
        slug: "perfis-permissoes/gerente",
        file: "perfis-permissoes/gerente",
      },

      {
        title: "Administrador",
        slug: "perfis-permissoes/administrador",
        file: "perfis-permissoes/administrador",
      },

      { title: "Permissões do Evento", slug: "perfis-permissoes/permissoes-evento", file: "perfis-permissoes/permissoes-evento" },
    ],
  },

  // Apresentações
  {
    title: "Apresentações",
    items: [{ title: "Apresentações", slug: "apresentacoes/introducao", file: "apresentacoes/introducao" }],
  },

  // Biblioteca e Área Pública
  {
    title: "Biblioteca e Área Pública",
    items: [
      { title: "Biblioteca", slug: "biblioteca/introducao", file: "biblioteca/introducao" },
      { title: "Área Pública", slug: "publico/introducao", file: "publico/introducao" },
    ],
  },

  // Outros
  {
    title: "Outros",
    items: [{ title: "Notificações", slug: "notificacoes", file: "notificacoes" }],
  },
];

export function flattenDocItems(sections: DocSection[]): DocItem[] {
  function flattenItem(item: DocItem): DocItem[] {
    return [item, ...(item.children ?? []).flatMap(flattenItem)];
  }

  return sections.flatMap((section) =>
    section.items.flatMap(flattenItem)
  );
}

// Busca item a partir de um slug
export function findDocItemBySlug(slug: string): DocItem | undefined {
  return flattenDocItems(docConfig).find((item) => item.slug === slug);
}

/**
 * Dado um slug que não existe como página própria,
 * encontra o primeiro item navegável do docConfig cujo slug começa com esse prefixo.
 * Retorna o slug do primeiro match, ou undefined se não encontrar.
 */
export function findFirstChildSlug(prefix: string): string | undefined {
  const prefixDepth = prefix === "" ? 0 : prefix.split("/").length;

  const all = flattenDocItems(docConfig);
  const match = all.find((item) => {
    if (!item.slug.startsWith(`${prefix}/`)) return false;
    // Só aceita itens exatamente um nível abaixo do prefix
    const itemDepth = item.slug.split("/").length;
    return itemDepth === prefixDepth + 1;
  });

  return match?.slug;
}

export function getDocBreadcrumb(slug: string): DocItem[] {
  const all = flattenDocItems(docConfig);
  const current = all.find((item) => item.slug === slug);
  if (!current) return [];
  const parent = all.find((item) =>
    item.children?.some((child) => child.slug === slug),
  );
  return parent ? [parent, current] : [current];
}

/**
 * Gera um mapa de segmento → label a partir do docConfig.
 * Cobre segmentos simples ("eventos") e slugs completos ("eventos/criacao").
 * O breadcrumb pode usar qualquer um dos dois para resolver o label correto.
 */
export function buildDocLabelMap(): Record<string, string> {
  const map: Record<string, string> = {
    documentacao: "Documentação",
  };

  const all = flattenDocItems(docConfig);

  for (const item of all) {
    // Slug completo → título do item
    map[item.slug] = item.title;

    // Último segmento → título (fallback para segmentos parciais)
    const lastSegment = item.slug.split("/").at(-1);
    if (lastSegment && !map[lastSegment]) {
      map[lastSegment] = item.title;
    }
  }

  // Segmentos de seção que não existem como slug de item
  for (const section of docConfig) {
    for (const item of section.items) {
      const prefix = item.slug.split("/")[0];
      if (!map[prefix]) {
        map[prefix] = section.title;
      }
    }
  }

  return map;
}

export default docConfig;
