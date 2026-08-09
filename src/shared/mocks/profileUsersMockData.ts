import { AppUser } from "@/features/user/types/user.types";

export const mockProfileUsers: AppUser[] = [
  {
    id: "1",
    username: "alice.s",
    email: "alice@test",
    name: "Alice Silva",
    avatar: "",
    role: "gerente",
    recentEvents: ["Semana X", "Semana Y"],
  },
  {
    id: "2",
    username: "bruno.c",
    email: "bruno@test",
    name: "Bruno Costa",
    avatar: "",
    role: "avaliador",
    recentEvents: ["Hackathon"],
  },
  {
    id: "3",
    username: "carla",
    email: "carla@test",
    name: "Carla Souza",
    avatar: "https://res.cloudinary.com/dn5fb092n/image/upload/v1756151843/p6ikonzwc1c2f2zk1ov6.jpg",
    role: "administrador",
    recentEvents: [],
  },
];

export const fetchUsers = async (q: string, signal?: AbortSignal): Promise<AppUser[]> => {
  await new Promise((r) => setTimeout(r, 500));
  if (signal?.aborted) throw new DOMException("aborted", "AbortError");
  const sample: AppUser[] = [
    { id: "1", name: "Alice Silva", username: "alice.s", email: "alice@test", avatar: "", role: "gerente", recentEvents: ["Semana X"] },
    { id: "2", name: "Bruno Costa", username: "bruno.c", email: "bruno@test", avatar: "", role: "avaliador", recentEvents: ["Hackathon"] },
    { id: "3", name: "Carla Souza", username: "carla", email: "carla@test", avatar: "https://...jpg", role: "gerente" },
    { id: "4", name: "Diego Lima", username: "diego", email: "diego@test", avatar: "", role: "avaliador" },
    { id: "5", name: "Eduarda Alves", username: "eduarda", email: "eduarda@test", avatar: "", role: "administrador" },
  ];

  if (!q) return sample;
  const lower = q.toLowerCase();
  return sample.filter((u) => (u.name || "").toLowerCase().includes(lower) || (u.username || "").toLowerCase().includes(lower));
};

export const fetchRecentCollaborators = async (signal?: AbortSignal): Promise<AppUser[]> => {
  await new Promise((r) => setTimeout(r, 300));
  if (signal?.aborted) throw new DOMException("aborted", "AbortError");
  return [
    { id: "1", name: "Alice Silva", username: "alice.s", email: "alice@test", avatar: "", role: "gerente", recentEvents: ["Semana X"] },
    { id: "2", name: "Bruno Costa", username: "bruno.c", email: "bruno@test", avatar: "", role: "avaliador", recentEvents: ["Hackathon"] },
  ];
};

export const fetchMaybeKnow = async (signal?: AbortSignal): Promise<AppUser[]> => {
  await new Promise((r) => setTimeout(r, 300));
  if (signal?.aborted) throw new DOMException("aborted", "AbortError");
  return [
    { id: "3", name: "Carla Souza", username: "carla", email: "carla@test", avatar: "", role: "gerente" },
    { id: "4", name: "Diego Lima", username: "diego", email: "diego@test", avatar: "", role: "avaliador" },
    { id: "5", name: "Eduarda Alves", username: "eduarda", email: "eduarda@test", avatar: "", role: "gerente" },
  ];
};