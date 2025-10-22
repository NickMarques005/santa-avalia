export interface ConversationLastSeen {
  _id?: string;
  conversationId: string;       // id da conversa
  userId: string;               // id do usuário
  lastSeenAt: string;           // ISO timestamp (última vez que usuário "marcou como lido")
  lastSeenMessageId?: string;   // última mensagem vista
}