import { PROJECT_IMPORT_COLUMNS } from "@/features/projects/helpers/import/projectCsvImport";
import { DISCIPLINE_IMPORT_COLUMNS } from "@/features/disciplines/helpers/import/disciplineCsvImport";
import type { ImportColumn } from "@shared/lib/csv-import";

export type ImportResourceKind = "projects" | "disciplines";

type ImportTemplate = {
  filename: string;
  columns: readonly ImportColumn[];
  examples: string[][];
  /** o que cada coluna espera — aparece no passo de envio do arquivo */
  hints: { column: string; text: string }[];
};

export const IMPORT_TEMPLATES: Record<ImportResourceKind, ImportTemplate> = {
  projects: {
    filename: "modelo-projetos.csv",
    columns: PROJECT_IMPORT_COLUMNS,
    examples: [
      ["Robô seguidor de linha", "Robô autônomo que segue uma faixa preta.", "Física | Programação", "Ana Souza", "ana@escola.edu.br", "2024001", "sim"],
      ["Robô seguidor de linha", "", "", "Bruno Lima", "bruno@escola.edu.br", "2024002", ""],
      ["Horta inteligente", "Irrigação automática com sensor de umidade.", "Biologia", "Carla Dias", "", "2024003", "sim"],
    ],
    hints: [
      { column: "projeto", text: "Uma linha por membro: repita o nome do projeto em cada integrante." },
      { column: "descricao, disciplinas", text: "Basta preencher na primeira linha do projeto. Separe disciplinas com | — as que não existirem serão criadas." },
      { column: "membro, email, ra", text: "Nome do integrante (obrigatório no evento); email e RA são opcionais." },
      { column: "lider", text: "\"sim\" ou \"x\" marca o líder (um por projeto)." },
    ],
  },
  disciplines: {
    filename: "modelo-disciplinas.csv",
    columns: DISCIPLINE_IMPORT_COLUMNS,
    examples: [
      ["Física", "Mecânica, eletricidade e ondas.", "Prof. Marcos Lima | Profa. Júlia Reis"],
      ["Programação", "", "Prof. Renato Alves"],
    ],
    hints: [
      { column: "nome", text: "Uma disciplina por linha; nomes já existentes são ignorados." },
      { column: "responsaveis", text: "Professores responsáveis, separados por |." },
    ],
  },
};
