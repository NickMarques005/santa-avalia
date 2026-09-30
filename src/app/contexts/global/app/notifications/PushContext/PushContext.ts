import { createContext } from "react";
import { PushContextType } from "./types";

export const PushContext = createContext<PushContextType>({
  supported: false,
  needsInstall: false,
  permission: "unsupported",
  isRegistered: false,
  isBusy: false,
  enable: async () => ({ ok: false, reason: "unsupported" }),
  disable: async () => {},
  sendTest: async () => ({ attempted: 0, sent: 0, failed: 0, deactivated: 0, transientFailures: 0 }),
});
