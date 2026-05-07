const ROOT = "ajuda";

// Sub-rotas do Help
export const HelpSubPaths = {
  FAQ:     "faq",
  CONTACT: "contato",
} as const;

type HelpSubKey   = keyof typeof HelpSubPaths;
type HelpSubValue = typeof HelpSubPaths[HelpSubKey];

// Segmentos de rota
export const HelpPaths = {
  ROOT,
  ...HelpSubPaths,
} as const;

// Paths completos (usados em Link / navigate)
export const CompleteHelpPaths = {
  ROOT:    `/${ROOT}`,
  FAQ:     `/${ROOT}/${HelpSubPaths.FAQ}`,
  CONTACT: `/${ROOT}/${HelpSubPaths.CONTACT}`,
} as const;

// Helpers de navegação

/** Raiz do help center */
export const helpRootPath = () => CompleteHelpPaths.ROOT;

/** Sub-rota específica do help */
export const helpSubPath = (sub: HelpSubValue) => `/${ROOT}/${sub}`;

/** Helpers nomeados */
export const helpTopicPath = {
  faq:     () => CompleteHelpPaths.FAQ,
  contact: () => CompleteHelpPaths.CONTACT,
};

export default {
  HelpPaths,
  HelpSubPaths,
  CompleteHelpPaths,
  helpRootPath,
  helpSubPath,
  helpTopicPath,
};