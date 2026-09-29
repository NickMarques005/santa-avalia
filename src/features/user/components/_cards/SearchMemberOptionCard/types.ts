import { AppUser } from "@/features/user/types/user.types";

export interface SearchMemberOptionCardProps {
  user: AppUser;
  onAdd?: (user: AppUser) => void;
  excluded?: boolean;
  // Modo de seleção — troca o botão de adicionar por um switch, permitindo
  // marcar vários usuários sem que saiam da lista a cada clique.
  selectionMode?: boolean;
  selected?: boolean;
  // Card mais compacto (avatar/textos/ação menores) — usado em listas
  // densas, ex.: resultados de busca em AcademicResponsiblesField.
  compact?: boolean;
}
