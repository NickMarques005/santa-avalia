import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate, matchPath } from "react-router-dom";
import MenuTabBar from "../MenuTabBar";
import { MenuTabKey } from "../MenuTabBar/types";
import { AppMainMenuTabBarProps } from "./types";

type RouteMap<Key extends MenuTabKey> = Partial<Record<Key, string | string[]>>;

function normalizePath(p: string) {
  if (p === "/") return p;
  return p.replace(/\/+$/, "");
}

export default function AppMainMenuTabBar<Key extends MenuTabKey = MenuTabKey>({
  options,
  routeMap = {} as RouteMap<Key>,
  controlledActiveKey = null,
  onChange,
  size = "md",
  activeColor = "#d12a30",
  replace = false,
  matchEnd = false,
}: AppMainMenuTabBarProps<Key>) {
  const navigate = useNavigate();
  const location = useLocation();

  // monta padrões a partir do routeMap
  const patterns = useMemo(() => {
    const arr: Array<{ key: Key; pattern: string }> = [];
    (Object.keys(routeMap) as Key[]).forEach((k) => {
      const v = routeMap[k];
      if (!v) return;
      if (Array.isArray(v)) {
        v.forEach((p) => {
          if (p) arr.push({ key: k, pattern: normalizePath(p) });
        });
      } else {
        arr.push({ key: k, pattern: normalizePath(v) });
      }
    });
    return arr;
  }, [routeMap]);

  // inferir a tab a partir da rota atual
  const inferredFromLocation = useMemo(() => {
    const pathname = normalizePath(location.pathname);
    for (const { key, pattern } of patterns) {
      const matched = matchPath({ path: pattern, end: matchEnd }, pathname);
      if (matched) return key;
    }
    return null as Key | null;
  }, [location.pathname, patterns, matchEnd]);

  // --- importante: não inicializar com options[0] !!
  // estado local que guarda a key quando o componente é uncontrolled
  const [localActive, setLocalActive] = useState<Key | null>(null);

  // activeKey final: prioridade: controlledActiveKey (quando != null) -> inferredFromLocation -> localActive
  const activeKey = (controlledActiveKey ?? inferredFromLocation ?? localActive) as Key | null;

  // sincroniza localActive com a rota quando estiver uncontrolled.
  // Se inferredFromLocation for null, setamos localActive para null (nenhuma tab).
  useEffect(() => {
    if (controlledActiveKey !== null) return; // componente controlado: não mexer no estado local
    setLocalActive(inferredFromLocation ?? null);
  }, [inferredFromLocation, controlledActiveKey]);

  const handleTabChange = (k: Key) => {
    if (controlledActiveKey === null) setLocalActive(k);
    onChange?.(k);

    const targetPaths = routeMap[k];
    if (!targetPaths) return;

    if (Array.isArray(targetPaths)) {
      const chosen = targetPaths.find((p) => Boolean(p));
      if (!chosen) return;
      const normalized = normalizePath(chosen);
      if (replace) navigate(normalized, { replace: true });
      else navigate(normalized);
    } else {
      const normalized = normalizePath(targetPaths);
      if (replace) navigate(normalized, { replace: true });
      else navigate(normalized);
    }
  };

  return (
    <MenuTabBar
      options={options}
      activeKey={(activeKey ?? undefined) as Key}
      onChange={handleTabChange}
      size={size}
      activeColor={activeColor}
    />
  );
}