export interface MessageReceipt {
  id?: string;
  messageId: string;          // id da mensagem
  conversationId?: string;    // id da conversa
  userId: string;             // quem leu
  readAt: string;             // ISO timestamp
  meta?: Record<string, any>; // dados extras
}