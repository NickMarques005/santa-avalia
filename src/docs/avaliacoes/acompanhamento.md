# Acompanhamento em Tempo Real

Durante o evento, a organização acompanha as avaliações no painel ao vivo. Veja [Ao Vivo](/documentacao/eventos/ao-vivo).

## O que se acompanha

- **Andamento:** projetos avaliados (todas as avaliações concluídas) e avaliações concluídas, em andamento, pendentes e **atrasadas** (sessão terminou sem início).
- **Não avaliadas:** avaliações sem envio quando o evento foi encerrado; e **grupos que não compareceram**.
- **Quem está avaliando agora**, atividade recente e **alertas** (críticos e avisos) com atalhos para resolver, como ajustar o horário de um avaliador. Se uma sessão for sincronizada ou trocada e o horário de alguém ficar fora dela, aparece o alerta de **horário fora da sessão**.
- A lista de avaliações é agrupada por sessão (em andamento, próximas, encerradas, sem sessão) e carregada aos poucos, 50 por vez. Quem gerencia o evento vê as de todos; os demais, só as suas.

## Gerenciando cada avaliação

Quem gerencia avaliações pode:

- **Bloquear ou desbloquear** a edição do avaliador;
- **Reabrir** uma avaliação enviada: ela volta a ser editável e a **nota some até o novo envio**;
- **Marcar como "não compareceu"** quando o grupo não se apresentou;
- **Descartar da consolidação** (com motivo opcional, visível só à organização) ou **restaurar**: a avaliação descartada sai da média e dos destaques, mas não é apagada. Ela continua na lista de avaliações do evento com o selo **Descartada**, e o motivo aparece nos resultados.
  - **Restaurar** devolve a avaliação à nota **com as mesmas respostas**: não abre uma nova avaliação. Para o avaliador responder de novo, restaure e depois use **Reabrir**. Uma avaliação descartada não pode ser reaberta direto.

Enquanto uma **revisão do formulário** estiver pausando as respostas, as avaliações desse formulário não podem ser desbloqueadas: elas voltam sozinhas quando a revisão é publicada ou descartada. Se você remover um bloqueio manual ou reabrir uma avaliação nesse período, ela continua pausada até o fim da revisão.

Horário e avaliadores de um vínculo podem ser ajustados sem despublicar o projeto, com o evento aberto. Veja [Vínculos de Avaliação](/documentacao/avaliacoes/vinculos).

## Nota consolidada

A nota do projeto é calculada pelo servidor a partir das avaliações **enviadas, com nota e não descartadas**:

- **Por formulário:** média simples (ou ponderada pelo peso de cada avaliador, se o evento usa média ponderada). Avaliações sem nota ficam de fora, nunca contam como zero.
- **Entre formulários:** cada formulário com nota entra com seu peso relativo, reajustado entre os que já têm nota (sem pesos, todos valem igual). O percentual permite comparar formulários de escalas diferentes.
- **Destaques:** se o evento define um limite de destoante (em pontos), avaliações que se afastam da média além dele são sinalizadas; só sinalizadas, descartar é decisão do organizador. Com menos de 3 avaliações não há destaque.
- **Sem posição:** não existe ranking. A gestão pode ordenar os projetos por nota, mas ninguém vê colocação; para reconhecer projetos, use a [Premiação](/documentacao/eventos/premiacao). O resultado é **provisório** durante o evento e **final** após o encerramento.

Se nenhum formulário do evento gera nota, não há nota final; ainda dá para divulgar uma premiação escolhida à mão.

## Lembretes e encerramento

O sistema envia lembretes 24 horas e 1 hora antes do início, aviso de evento acabando (cerca de 30 minutos antes do fim; a organização recebe um resumo) e lembrete diário de pendências. Quem gerencia o evento escolhe quais avisos são enviados. Veja [Notificações](/documentacao/notificacoes).

Se todas as avaliações já foram enviadas antes do prazo, a organização pode encerrar o evento. Avaliações em aberto viram **não avaliadas** e o resultado é congelado. Veja [Encerramento](/documentacao/eventos/encerramento).
