# Agendamento

O agendamento define quando o evento acontece, quando as avaliações podem ser feitas e como o evento avança sozinho entre os status.

## Período e horários

O evento tem um período e os horários em que acontece, que podem ser **únicos**, **diários** (todo dia ou em dias da semana escolhidos) ou **semanais**. Deles saem o início e o fim efetivos, sempre no horário de Brasília, e cada ocorrência vira uma **sessão**. Para publicar, o período precisa estar definido e no futuro.

Não há datas de inscrição ou de avaliação no período: o prazo de inscrição e o de edição de projetos ficam nas [Configurações](/documentacao/eventos/configuracoes), e a janela de cada avaliação vem das sessões e dos vínculos (veja [Avaliações durante o Evento](/documentacao/eventos/avaliacoes-evento)).

## Como o evento avança

Publicado, o evento passa sozinho de **Agendado** para **Em andamento** no início e para **Encerrado** no fim. Isso não pode ser desligado; despublicar cancela o agendamento até a próxima publicação. A organização também pode iniciar antes, estender o prazo, encerrar antecipadamente ou cancelar, pelo [acompanhamento ao vivo](/documentacao/eventos/ao-vivo).

## Sessões

Cada sessão tem título, descrição, local e modalidade (presencial, virtual ou a do horário). Projetos e formulários designados a ela definem quando cada vínculo pode ser avaliado. O **modo de sessões** define o peso disso:

- **Livre**: designar sessão é opcional.
- **Designada**: a avaliação só abre dentro da janela da sessão, e todo vínculo precisa de uma sessão.

O modo só muda com o evento em rascunho. Com o evento em andamento, os vínculos entre sessões, projetos e formulários ficam travados; depois do fim, as sessões são só para consulta.

### Sessões desatualizadas

Se a data ou o horário do período muda, as sessões são geradas de novo. Uma sessão antiga que já tinha informações ou formulários designados não é apagada: fica **desatualizada**, e a nova nasce em branco. A organização pode sincronizá-la com uma sessão atual (leva tudo e remove a antiga), copiar só o que quiser para uma sessão atual ou removê-la, deixando seus formulários sem sessão. Um formulário só pode estar em uma sessão, então é movido, não duplicado. Horário e fuso nunca são copiados.

Enquanto houver sessão desatualizada com formulários, a publicação fica bloqueada. O mesmo vale para avaliador com horário marcado fora do período da sessão do formulário (ou do evento, se o formulário não tem sessão).

## Lembretes automáticos

Enviados sem configuração. Cada pessoa escolhe por quais canais recebê-los nas [preferências de notificação](/documentacao/conta/configuracoes) da conta.

| Aviso | Quando | Quem recebe |
|---|---|---|
| Evento começa em breve | 24 h antes do início | Todos os envolvidos |
| Evento começa em breve | 1 h antes do início | Organização e avaliadores |
| Evento está acabando | 30 min antes do fim | Quem tem avaliação pendente e a organização |
| Avaliações pendentes | No máximo a cada 24 h, para pendências com mais de 3 h | O avaliador com pendências |

O canal de cada pessoa segue as preferências dela. Veja [Notificações](/documentacao/notificacoes).
