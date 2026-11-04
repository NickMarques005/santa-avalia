import { ReportBlockDefinition, ReportType } from "../types/report.types";

// Catálogo de peças (blocos) opcionais por tipo de relatório — espelha
// progress/RDN-reports-postevento.md §2. É um catálogo estático (mesmo
// padrão de EVENT_ROLE_PERMISSIONS), não uma entidade editável. O backend é
// a fonte de verdade para validação; isso aqui existe só para exibir
// labels/descrições na UI (cards, form de geração).
export const REPORT_BLOCK_CATALOG: Record<ReportType, ReportBlockDefinition[]> = {
  evaluation: [
    { id: "answers_breakdown", label: "Respostas por questão", description: "Score individual de cada questão respondida.", chart: false },
    { id: "section_breakdown", label: "Breakdown por seção", description: "Score agrupado por seção do formulário.", chart: false },
    { id: "form_average_comparison", label: "Comparação com a média do formulário", description: "Só aparece quando há múltiplos avaliadores no mesmo vínculo.", chart: false },
    { id: "evaluator_feedback", label: "Feedback do avaliador", description: "Comentário geral deixado pelo avaliador.", chart: false },
  ],
  project: [
    { id: "per_evaluator_grades", label: "Notas por avaliador", description: "Respeita a configuração de anonimização do evento.", chart: false },
    { id: "evaluations_detail", label: "Respostas por avaliação", description: "Uma tabela por avaliação: seção, questão, resposta, nota da questão e nota final.", chart: false },
    { id: "section_breakdown", label: "Score por critério", description: "Score médio por critério de cada formulário.", chart: false },
    { id: "std_deviation", label: "Desvio padrão", description: "Desvio padrão entre avaliadores.", chart: false },
    { id: "outliers", label: "Outliers", description: "Avaliações destoantes identificadas na consolidação.", chart: false },
    { id: "evaluator_feedback", label: "Feedbacks consolidados", description: "Comentários de todos os avaliadores.", chart: false },
    { id: "event_average_comparison", label: "Comparação com a média do evento", description: "Compara com a média da disciplina no evento.", chart: false },
    { id: "attention_flag", label: "Indicador de atenção", description: "Sinaliza nota abaixo da média configurada do formulário.", chart: false },
    { id: "score_chart", label: "Gráfico de nota por critério", description: "Visualização da distribuição de pontos por seção.", chart: true },
  ],
  event: [
    { id: "project_ranking", label: "Ranking de projetos", description: "Projetos ordenados por nota final.", chart: false },
    { id: "evaluations_list", label: "Avaliações realizadas", description: "Uma linha por avaliação concluída: projeto, avaliador, formulário, nota e situação.", chart: false },
    { id: "score_distribution_chart", label: "Distribuição de notas", description: "Histograma normalizado de 0 a 10.", chart: true },
    { id: "evaluator_participation", label: "Participação dos avaliadores", description: "Avaliações designadas vs. concluídas.", chart: false },
    { id: "unevaluated_projects", label: "Projetos sem avaliação", description: "Projetos sem nenhuma avaliação completa.", chart: false },
    { id: "discipline_breakdown", label: "Breakdown por disciplina", description: "Omitido automaticamente se o evento tiver só 1 disciplina.", chart: false },
    { id: "attention_flag", label: "Seção de atenção", description: "Projetos abaixo da média configurada de algum formulário.", chart: false },
  ],
  comparative: [
    {
      id: "top_n_highlight",
      label: "Destaque dos melhores",
      description: "Realça os N projetos com melhor nota.",
      chart: false,
      param: { key: "top_n_highlight", type: "int", default: 5, min: 1, max: 20 },
    },
    { id: "criteria_comparison", label: "Comparação por critério", description: "Aproveitamento médio de cada projeto em cada critério do formulário.", chart: false },
    { id: "attention_flag", label: "Indicador de atenção", description: "Destaca projetos abaixo da média configurada.", chart: false },
    { id: "scatter_chart", label: "Gráfico de dispersão", description: "Nota × número de avaliações.", chart: true },
  ],
};
