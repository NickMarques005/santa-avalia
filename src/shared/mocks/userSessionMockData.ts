import { UserSession } from "../../features/user/types/session.types";


export const mockSessions: UserSession[] = [
  {
    id: "1",
    sessionId: "sess_1",
    signedIn: "15 de Julho, 2025 13:30",
    lastAccess: "16 de Julho, 2025 08:45",
    isCurrent: true,
    isRevoked: false,
    deviceType: "desktop",
    deviceName: "Chrome no Windows",
    deviceLocation: "Santos",
    ipAddress: "189.34.167.88",
  },
  {
    id: "2",
    sessionId: "sess_2",
    signedIn: "13 de Julho, 2025 18:20",
    lastAccess: "14 de Julho, 2025 22:10",
    isCurrent: false,
    isRevoked: false,
    deviceType: "mobile",
    deviceName: "Safari no iPhone",
    deviceLocation: "São Paulo",
    ipAddress: "200.144.12.45",
  },
  {
    id: "3",
    sessionId: "sess_3",
    signedIn: "12 de Julho, 2025 09:10",
    lastAccess: "13 de Julho, 2025 17:50",
    isCurrent: false,
    isRevoked: true,
    deviceType: "desktop",
    deviceName: "Edge no Windows",
    deviceLocation: "Curitiba",
    ipAddress: "143.107.255.1",
  },
];