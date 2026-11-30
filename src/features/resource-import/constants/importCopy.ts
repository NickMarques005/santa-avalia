import type { ImportResourceKind } from "./importTemplates";

// Textos do painel por recurso: "projeto" é masculino e "disciplina" é feminino, então a concordância vem daqui
export const IMPORT_COPY = {
  projects: {
    title: "Importar projetos",
    one: "projeto",
    many: "projetos",
    several: "vários",
    created: { one: "importado", many: "importados" },
    none: "Nenhum projeto importado",
    ready: "prontos para importar",
    willImport: "Serão importados",
    refuse: { one: "recusado", many: "recusados" },
    listed: { one: "Ele já aparece", many: "Eles já aparecem" },
  },
  disciplines: {
    title: "Importar disciplinas",
    one: "disciplina",
    many: "disciplinas",
    several: "várias",
    created: { one: "importada", many: "importadas" },
    none: "Nenhuma disciplina importada",
    ready: "prontas para importar",
    willImport: "Serão importadas",
    refuse: { one: "recusada", many: "recusadas" },
    listed: { one: "Ela já aparece", many: "Elas já aparecem" },
  },
} as const satisfies Record<ImportResourceKind, unknown>;

export type ImportCopy = (typeof IMPORT_COPY)[ImportResourceKind];

// "1 projeto" / "3 disciplinas"
export const countResources = (count: number, copy: ImportCopy) => `${count} ${count === 1 ? copy.one : copy.many}`;
