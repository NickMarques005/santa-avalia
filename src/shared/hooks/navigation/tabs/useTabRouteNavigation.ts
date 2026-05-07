import { useCallback, useMemo } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";

type RouteMapping<T extends string> = Record<T, string>;

type Options = {
  idParamName?: string;
  replaceOnNavigate?: boolean;
  preserveSearch?: boolean;
  useHash?: boolean;
};

export function useTabRouteNavigation<T extends string>(
  mapping: RouteMapping<T>,
  opts: Options = {}
) {
  const {
    idParamName = "id",
    replaceOnNavigate = false,
    preserveSearch = false,
    useHash = false,
  } = opts;

  const location = useLocation();
  const navigate = useNavigate();
  const params = useParams<Record<string, string | undefined>>();

  const fillParams = useCallback(
    (pattern: string) =>
      String(pattern).replace(/:([a-zA-Z0-9_]+)/g, (_, key) => {
        const val = params[key];
        return typeof val !== "undefined" ? String(val) : "";
      }),
    [params]
  );

  const rootPrefix = useMemo(() => {
    const pathname = location.pathname;

    const idVal = params[idParamName];
    if (idVal) {
      const needle = `/${idVal}`;
      const idx = pathname.indexOf(needle);
      if (idx !== -1) {
        return pathname.slice(0, idx) || "/";
      }
    }

    const values = Object.values(mapping) as string[];
    const candidates = values
      .map((p) => fillParams(p))
      .filter(Boolean)
      .sort((a, b) => b.length - a.length);

    for (const cand of candidates) {
      if (!cand) continue;
      if (cand.startsWith("/")) continue;
      const idx = pathname.indexOf(`/${cand}`);
      if (idx !== -1) {
        return pathname.slice(0, idx) || "/";
      }
    }

    const segs = pathname.split("/");
    if (segs.length > 1) {
      segs.pop();
      const p = segs.join("/") || "/";
      return p;
    }
    return "/";
  }, [location.pathname, mapping, params, idParamName, fillParams]);

  const buildAbsolutePath = useCallback(
    (pattern: string) => {
      const filled = fillParams(String(pattern));
      if (!filled) return "";

      // Se estiver usando hash navigation, retorna apenas o hash
      if (useHash) {
        return filled; // Ex: "#templates"
      }

      if (filled.startsWith("/")) {
        return filled.replace(/\/+/g, "/");
      }
      const rel = filled.startsWith(":") ? filled.replace(/^:/, "") : filled;
      const prefix = rootPrefix || "";
      const join = `${prefix}${
        prefix.endsWith("/") || rel.startsWith("/") ? "" : "/"
      }${rel}`;
      return join.replace(/\/+/g, "/");
    },
    [fillParams, rootPrefix, useHash]
  );

  const tabToPath = useMemo(() => {
    const out = {} as Record<T, string>;
    (Object.keys(mapping) as T[]).forEach((k) => {
      out[k] = buildAbsolutePath(String(mapping[k]));
    });
    return out;
  }, [mapping, buildAbsolutePath]);

  const activeTab = useMemo(() => {
    // Se estiver usando hash navigation
    if (useHash) {
      const hash = location.hash; // Ex: "#templates"
      const entries = Object.entries(tabToPath) as [T, string][];

      // Se não há hash, retorna a primeira tab (index/default)
      if (!hash) {
        const defaultEntry = entries.find(([_, path]) => !path || path === "");
        return defaultEntry ? defaultEntry[0] : entries[0]?.[0];
      }

      // Procura pela tab que corresponde ao hash
      for (const [tab, path] of entries) {
        if (path === hash) {
          return tab;
        }
      }

      // Fallback para a primeira tab
      return entries[0]?.[0];
    }

    // Lógica original para path navigation
    const pathname = location.pathname;
    const entries = Object.entries(tabToPath) as [T, string][];
    entries.sort((a, b) => b[1].length - a[1].length);
    for (const [tab, p] of entries) {
      if (!p) continue;
      const normalizedP = p.endsWith("/") ? p : `${p}/`;
      if (
        pathname === p ||
        pathname.startsWith(normalizedP) ||
        pathname.startsWith(p)
      ) {
        return tab;
      }
    }
    return undefined;
  }, [location.pathname, location.hash, tabToPath, useHash]);

  const navigateTo = useCallback(
    (tab: T, optsNav?: { replace?: boolean }) => {
      const path = tabToPath[tab];
      if (path === undefined) return;

      const replace =
        typeof optsNav?.replace === "boolean"
          ? optsNav.replace
          : replaceOnNavigate;

      // Se estiver usando hash navigation
      if (useHash) {
        const currentPath = location.pathname;
        const search = preserveSearch ? location.search : "";
        const newHash = path; // Ex: "#templates" ou ""

        navigate(`${currentPath}${search}${newHash}`, { replace });
        return;
      }

      // Lógica original para path navigation
      const search = preserveSearch ? location.search : "";
      navigate(path + (search ?? ""), { replace });
    },
    [
      navigate,
      tabToPath,
      replaceOnNavigate,
      preserveSearch,
      location.pathname,
      location.search,
      useHash,
    ]
  );

  const onTabChange = useCallback((tab: T) => navigateTo(tab), [navigateTo]);

  const pathFor = useCallback((tab: T) => tabToPath[tab], [tabToPath]);

  return {
    activeTab: activeTab as T,
    tabToPath,
    pathFor,
    navigateTo,
    onTabChange,
  } as const;
}
