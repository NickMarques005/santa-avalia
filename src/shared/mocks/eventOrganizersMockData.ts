import { EventMember } from "@/shared/types/features/event/event.types";

// 3 organizadores para exibição nas informações do evento
export const mockOrganizers: EventMember[] = [
  {
    id: "u1",
    name: "Maria Silva",
    username: "maria.silva",
    email: "maria.silva@uni.edu",
    avatar:
      "https://res.cloudinary.com/dn5fb092n/image/upload/v1756151843/p6ikonzwc1c2f2zk1ov6.jpg",
    role: "administrador",
    status: "active",
    isOrganizer: true,
  },
  {
    id: "u8",
    name: "Rafael Mendes",
    username: "rafael.mendes",
    email: "rafael.mendes@empresa.com",
    avatar: "",
    role: "gerente",
    status: "active",
    isOrganizer: true,
  },
  {
    id: "u7",
    name: "Beatriz Lima",
    username: "beatriz.lima",
    email: "beatriz.lima@uni.edu",
    avatar: "",
    role: "avaliador",
    status: "active",
    isOrganizer: false,
  },
];
