import { ParamSerializer } from "@/shared/types/params/search-params.types";

export const stringParam = (defaultValue = ""): ParamSerializer<string> => ({
  parse: (raw) => raw ?? defaultValue,
  serialize: (v) => (v === defaultValue ? null : v),
});

export const numberParam = (defaultValue = 1): ParamSerializer<number> => ({
  parse: (raw) => {
    const n = Number(raw);
    return isNaN(n) || n < 1 ? defaultValue : n;
  },
  serialize: (v) => (v === defaultValue ? null : String(v)),
});

export const enumParam = <T extends string>(
  validValues: readonly T[],
  defaultValue: T
): ParamSerializer<T> => ({
  parse: (raw): T =>
    raw && (validValues as readonly string[]).includes(raw)
      ? (raw as T)
      : defaultValue,
  serialize: (v) => (v === defaultValue ? null : v),
});