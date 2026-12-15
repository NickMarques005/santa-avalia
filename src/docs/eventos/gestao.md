# Publicação e Gestão do Evento

A gestão reúne as ações que mudam o estado do evento como um todo. Cada uma só está disponível a quem tem a permissão correspondente.

- **Duplicar**: cria uma cópia com configurações, disciplinas e estrutura, sem período, membros, projetos nem dados preenchidos.
- **Arquivar**: deixa o evento somente leitura e fora das listagens ativas, sem perder histórico. É reversível.
- **Excluir**: dá para recuperar por 30 dias; depois, só um administrador da plataforma restaura ou apaga em definitivo. Não é possível com o evento em andamento nem com resultados publicados.

## Publicar

Antes de publicar, uma **checagem de prontidão** aponta o que falta.

**Bloqueios:**

- período definido e no futuro
- ao menos um projeto; todos publicados e cada um com formulário vinculado, também publicado
- pesos dos vínculos somando 100% em cada projeto
- no modo de sessões Designada, todo vínculo com sessão e nenhuma sessão desatualizada com formulários
- avaliadores atribuídos, nenhum vínculo restrito sem avaliador e ninguém avaliando o próprio grupo
- horários marcados dos avaliadores dentro do período da sessão (ou do evento)

**Avisos** (não bloqueiam): evento sem membros, descrição ou imagem; inscrições abertas sem prazo, prazo depois do fim ou vagas menores que o número de membros; formulário que não gera nota (não entra na nota do projeto).

Ao publicar, o evento fica **Agendado**, início e encerramento passam a ser automáticos e os membros são notificados. Se o início já passou, ele começa assim que for publicado. Veja [Agendamento](/documentacao/eventos/agendamento).

## Despublicar

Volta o evento a **Rascunho** e cancela o início e o encerramento automáticos, sem mudar dados nem acessos. Libera o que a publicação trava, como o cálculo da nota e o modo de sessões.

- Só é possível **antes de o evento começar**. Em andamento, é preciso encerrar ou cancelar; encerrado não volta a rascunho; cancelado volta retirando o cancelamento (abaixo).
- Havendo avaliações iniciadas ou concluídas, organizadores e administradores podem despublicar mesmo assim, como override de emergência registrado nas atividades.

## Ciclo de vida manual

| Ação | Quando | Efeito |
|---|---|---|
| **Iniciar agora** | Agendado | Começa antes do previsto; as avaliações já podem ser iniciadas e os membros são avisados |
| **Estender prazo** | Agendado ou Em andamento | Novo término, até 30 dias de uma vez. Exige motivo, vale para todos e fica no histórico |
| **Encerrar evento** | Em andamento | Encerra antes do previsto. Veja [Encerramento](/documentacao/eventos/encerramento) |
| **Cancelar evento** | Agendado ou Em andamento | Exige motivo (3 a 500 caracteres), cancela o agendamento e avisa os membros; avaliações em aberto viram não avaliadas e o acompanhamento ao vivo fecha para todos |
| **Retirar cancelamento** | Cancelado | Volta a **Rascunho** com tudo o que existia antes de começar (projetos, formulários, vínculos, sessões, membros e convites). Apaga as avaliações, com respostas e anexos, e os resultados; elas são criadas de novo no próximo início. Depois é só ajustar o período e publicar |

## Membros e endereço

Convites e pedidos de entrada estão em [Membros e Convites](/documentacao/eventos/introducao/colaboradores); qualquer membro pode sair do evento. O endereço do evento é gerado do nome e muda com ele; em eventos publicados, o endereço antigo continua levando ao mesmo evento.
