import { UserSession, UserSessionDeviceType } from "@/features/user/types/session.types";
import { SessionViewModel } from "../types";

const ACTIVE_NOW_WINDOW_MS = 5 * 60 * 1000;

const relativeFormatter = new Intl.RelativeTimeFormat("pt-BR", { numeric: "auto" });
const absoluteFormatter = new Intl.DateTimeFormat("pt-BR", { dateStyle: "long", timeStyle: "short" });
const countryNames = new Intl.DisplayNames(["pt-BR"], { type: "region" });

const DEVICE_TYPE_LABELS: Record<UserSessionDeviceType, string> = {
  desktop: "Computador",
  mobile: "Celular",
  tablet: "Tablet",
  unknown: "Dispositivo desconhecido",
};

// O backend entrega o IP como o socket o viu: IPv4 chega como "::ffff:1.2.3.4".
const stripMappedPrefix = (raw: string) => raw.replace(/^::ffff:/i, "");

const isLocalhost = (ip: string) => ip === "127.0.0.1" || ip === "::1";

const isPrivateIp = (ip: string) =>
  /^10\./.test(ip) || /^192\.168\./.test(ip) || /^172\.(1[6-9]|2\d|3[01])\./.test(ip);

export const formatIp = (raw: string): string => {
  const ip = stripMappedPrefix(raw);
  if (isLocalhost(ip)) return "Localhost";
  return isPrivateIp(ip) ? `${ip} (rede local)` : ip;
};

const isLocalIp = (raw: string) => {
  const ip = stripMappedPrefix(raw);
  return isLocalhost(ip) || isPrivateIp(ip);
};

// O backend grava a localização como "cidade, UF, país" (país em código ISO), omitindo o que o geoip não achou.
export const parseLocation = (raw?: string): { city?: string; region?: string; country?: string } => {
  const parts = (raw ?? "").split(",").map((part) => part.trim()).filter(Boolean);
  const last = parts[parts.length - 1];
  const country = last && /^[A-Z]{2}$/.test(last) ? (countryNames.of(parts.pop()!) ?? last) : undefined;

  if (parts.length >= 2) {
    const region = parts.pop();
    return { city: parts.join(", "), region, country };
  }
  if (parts.length === 1) {
    return /^[A-Z0-9]{1,3}$/.test(parts[0]) ? { region: parts[0], country } : { city: parts[0], country };
  }
  return { country };
};

// Data ausente ou inválida vira null: o Intl lança RangeError com "Invalid Date" e derrubaria a página.
const toTime = (iso?: string): number | null => {
  const time = iso ? new Date(iso).getTime() : NaN;
  return Number.isNaN(time) ? null : time;
};

export const formatRelative = (iso?: string, now: number = Date.now()): string | undefined => {
  const time = toTime(iso);
  if (time === null) return undefined;
  const diffSeconds = Math.round((time - now) / 1000);
  const abs = Math.abs(diffSeconds);
  if (abs < 60) return relativeFormatter.format(0, "second");
  if (abs < 3600) return relativeFormatter.format(Math.round(diffSeconds / 60), "minute");
  if (abs < 86400) return relativeFormatter.format(Math.round(diffSeconds / 3600), "hour");
  return relativeFormatter.format(Math.round(diffSeconds / 86400), "day");
};

export const formatAbsolute = (iso?: string): string | undefined => {
  const time = toTime(iso);
  return time === null ? undefined : absoluteFormatter.format(time);
};

export const isActiveNow = (lastAccess?: string, now: number = Date.now()): boolean => {
  const time = toTime(lastAccess);
  return time !== null && now - time < ACTIVE_NOW_WINDOW_MS;
};

const UNAVAILABLE = "Não disponível";

const joinVersion = (name?: string, version?: string) => (name ? [name, version].filter(Boolean).join(" ") : "Não identificado");

const buildTitle = ({ browser, os }: UserSession) => {
  if (browser && os) return `${browser} em ${os}`;
  return browser ?? os ?? "Dispositivo desconhecido";
};

export const toSessionViewModel = (session: UserSession, now: number = Date.now()): SessionViewModel => {
  const { city, region, country } = parseLocation(session.deviceLocation);
  const known = [city ?? region, country].filter(Boolean).join(", ");
  const active = isActiveNow(session.lastAccess, now);
  const lastAccessRelative = formatRelative(session.lastAccess, now);

  return {
    sessionId: session.sessionId,
    isCurrent: session.isCurrent,
    deviceType: session.deviceType,
    deviceTypeLabel: DEVICE_TYPE_LABELS[session.deviceType] ?? DEVICE_TYPE_LABELS.unknown,
    title: buildTitle(session),
    browserLabel: joinVersion(session.browser, session.browserVersion),
    osLabel: joinVersion(session.os, session.osVersion),
    city,
    region,
    country,
    locationLabel: known || (isLocalIp(session.ipAddress) ? "Rede local" : "Localização indisponível"),
    ipLabel: formatIp(session.ipAddress),
    isActiveNow: active,
    statusLabel: active ? "Ativa agora" : lastAccessRelative ? `Ativa ${lastAccessRelative}` : "Ativa",
    signedInAbsolute: formatAbsolute(session.signedIn) ?? UNAVAILABLE,
    lastAccessAbsolute: formatAbsolute(session.lastAccess) ?? UNAVAILABLE,
    lastAccessRelative: lastAccessRelative ?? UNAVAILABLE,
    expiresAbsolute: formatAbsolute(session.expiresAt),
    expiresRelative: formatRelative(session.expiresAt, now),
  };
};

// Atual primeiro; as demais da mais recente para a mais antiga.
export const buildSessionViewModels = (sessions: UserSession[], now: number = Date.now()): SessionViewModel[] =>
  [...sessions]
    .sort((a, b) => Number(b.isCurrent) - Number(a.isCurrent) || (toTime(b.lastAccess) ?? 0) - (toTime(a.lastAccess) ?? 0))
    .map((session) => toSessionViewModel(session, now));
