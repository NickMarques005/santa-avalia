// Paleta fixa de 10 cores para avatares de presença (ex: "Fulano está
// editando") — a cor é escolhida deterministicamente a partir do id do
// usuário (mesmo hash sempre gera a mesma cor), não é persistida em lugar
// nenhum.
const PRESENCE_AVATAR_COLORS = [
  "#2563eb", // azul
  "#dc2626", // vermelho
  "#ea580c", // laranja
  "#16a34a", // verde
  "#7c3aed", // roxo
  "#0d9488", // teal
  "#db2777", // rosa
  "#d97706", // âmbar
  "#0891b2", // ciano
  "#4f46e5", // índigo
];

export const getPresenceAvatarColor = (id: string) => {
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = (hash * 31 + id.charCodeAt(i)) >>> 0;
  }
  return PRESENCE_AVATAR_COLORS[hash % PRESENCE_AVATAR_COLORS.length];
};
