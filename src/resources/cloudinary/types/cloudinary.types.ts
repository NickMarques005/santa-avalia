// Todos os contextos de upload disponíveis no app.
// Define pasta definitiva e permissão validada pelo backend.
// O upload sempre vai para santaavalia/temp/ primeiro —
// o backend move para a pasta definitiva ao confirmar o save da entidade.
export type UploadContext =
  | "profile" // avatar de usuário
  | "event" // imagem de capa do evento
  | "discipline" // avatar de disciplina
  | "academic-responsible" // avatar de responsável acadêmico (snapshot, sem conta de usuário por trás)
  | "project" // imagem de capa do projeto
  | "project-group-member" // avatar de membro do grupo do projeto (aluno)
  | "form-banner" // banner de topo do formulário
  | "form-screenshot" // snapshot gerado automaticamente — não upload direto do usuário
  | "form-inline" // imagem inserida dentro de seção do form builder
  | "form-reference" // imagem de referência/thumbnail do formulário
  | "report-logo" // logo do cabeçalho dos relatórios (PNG/JPG até 2 MB; asset com contagem de referências)
  | "presentation"; // avatar da apresentação (quadrado)

// Resposta do POST /api/storage/upload
export interface UploadResponse {
  url: string; // URL pública da imagem no Cloudinary
  imageId: string; // publicId — o backend usa para mover/deletar depois
}
