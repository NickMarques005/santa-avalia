# Formulários do Evento

O formulário é o instrumento da avaliação: define os critérios e campos pelos quais os avaliadores julgam cada projeto.

## Vários formulários por evento

Um evento pode ter vários formulários, e cada projeto pode usar mais de um. Isso permite, por exemplo, um formulário geral para todos e outro específico para uma categoria. Quem usa o quê é decidido pelos **vínculos** entre formulários e projetos.

Um formulário pode ser criado em branco, a partir de um template, a partir dos seus formulários ou importado do Google Forms ([importação](/documentacao/form-builder/google-forms/importacao)). Depois, é montado no [Form Builder](/documentacao/form-builder/introducao). As [Configurações do Evento](/documentacao/eventos/configuracoes) podem definir valores iniciais (pontuação, nota máxima, perguntas obrigatórias etc.) para os formulários novos.

## Vínculos entre formulários e projetos

Cada vínculo define:

- **Modo de acesso** — restrito (só os avaliadores designados) ou aberto (qualquer avaliador do evento)
- **Avaliadores designados**
- **Peso** do formulário na nota do projeto. Os pesos dos vínculos de cada projeto precisam somar 100% para o evento ser publicado
- **Sessão** e janela de avaliação, conforme o [modo de sessões](/documentacao/eventos/agendamento)

Vários vínculos podem ser criados de uma vez, combinando projetos e formulários.

## Quando o formulário trava

A estrutura (seções, perguntas e pontuação) só pode ser editada enquanto o formulário é rascunho. Fica travada quando ele é:

- **Publicado** — para mexer, despublique-o antes ou abra uma **revisão** (abaixo);
- **Arquivado** — restaure-o antes;
- **Encerrado** — estado final, assumido quando o evento termina. Nada mais muda, nem pode ser arquivado ou excluído.

Título, descrição e tema continuam editáveis, exceto em formulário encerrado.

## Corrigir o formulário durante o evento (revisão)

Achou uma pergunta errada ou faltando com o formulário já publicado? No construtor, use **Editar durante o evento**. Você passa a editar um **rascunho**; os avaliadores continuam respondendo a versão publicada até você publicar a revisão. Exige poder gerenciar recursos **e** avaliações do evento.

- **Bloquear respostas enquanto edito** (opcional): pausa as avaliações abertas deste formulário até a revisão ser publicada ou descartada. As respostas já dadas são mantidas. Avaliações criadas durante a revisão (novos vínculos, vagas abertas, convites externos) já entram pausadas, e nenhuma delas pode ser desbloqueada antes do fim da revisão. O painel mostra quantas avaliações abertas a pausa alcança e quantas já estavam bloqueadas.
- **Revisar e publicar** mostra o que mudou antes de ir ao ar. As notas das avaliações já enviadas são **recalculadas** com a versão nova.
- **Perguntas novas**: para quem já enviou, você escolhe deixá-las fora da nota ou reabrir essas avaliações para serem respondidas.
- **Perguntas removidas** que já têm respostas pedem confirmação: as respostas ficam guardadas e saem da nota.
- Para não mudar o sentido de respostas já dadas, algumas mudanças são recusadas em perguntas já respondidas: trocar o tipo, remover uma opção já marcada, encolher linhas/colunas de uma grade, mudar o mínimo/máximo de uma escala e mudar os pontos de uma pergunta de pontuação manual. O modo da nota final (calculada, manual ou sem nota) também não muda durante o evento.
- **Descartar** a revisão volta tudo à versão publicada. Encerrar o evento com uma revisão aberta a descarta automaticamente.

Vínculos (formulários de um projeto e peso relativo) continuam travados com o projeto publicado. Todo formulário vinculado precisa estar publicado para o evento ser publicado. Veja [Publicação do formulário](/documentacao/form-builder/publicacao).
