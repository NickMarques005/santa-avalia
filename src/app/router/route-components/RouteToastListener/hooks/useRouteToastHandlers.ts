import { RouteToastHandler } from "../types";

/**
 * Registry para handlers de "route toast".
 * Permite que features registrem handlers nomeados no bootstrapping do app.
 */
const handlers = new Map<string, RouteToastHandler>();

export const registerRouteToastHandler = (name: string, handler: RouteToastHandler) => {
  handlers.set(name, handler);
};

export const unregisterRouteToastHandler = (name: string) => {
  handlers.delete(name);
};

export const getRouteToastHandler = (name: string): RouteToastHandler | undefined => {
  return handlers.get(name);
};