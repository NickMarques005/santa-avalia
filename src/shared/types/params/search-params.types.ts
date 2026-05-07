export type ParamSerializer<T> = {
  parse: (raw: string | null) => T;
  serialize: (value: T) => string | null;
};

export type SetParamOptions = {
  /** replace: não empilha no histórico (padrão). push: empilha. */
  mode?: "replace" | "push";
};

export type ParamMap = Record<string, string | null>;