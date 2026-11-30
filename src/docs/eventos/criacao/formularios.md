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
- **Arquivado** — desarquive-o antes (ele volta como rascunho);
- **Encerrado** — estado final, assumido quando o evento termina. Nada mais muda, nem pode ser arquivado ou excluído.

Título, descrição e tema continuam editáveis, exceto em formulário encerrado.

## Corrigir o formulário durante o evento (revisão)

Achou uma pergunta errada ou faltando com o formulário já publicado? No construtor, use **Editar durante o evento**. Você passa a editar um **rascunho**; os avaliadores continuam respondendo a versão publicada até você publicar a revisão. Exige poder gerenciar recursos **e** avaliações do evento.

- **Bloquear respostas enquanto edito** (opcional): pausa as avaliações abertas deste formulário até a revisão ser publicada ou descartada. As respostas já dadas são mantidas. Avaliações criadas durante a revisão (novos vínculos, vagas abertas, convites externos) já entram pausadas, e nenhuma delas pode ser desbloqueada antes do fim da revisão. O painel mostra quantas avaliações abertas a pausa alcança e quantas já estavam bloqueadas.
- **Revisar e publicar** mostra o que mudou antes de ir ao ar, o efeito nas avaliações já enviadas e, se houver, o que impede a publicação.
- **Descartar** a revisão volta tudo à versão publicada. Encerrar o evento com uma revisão aberta a descarta automaticamente.

### O que acontece com as avaliações já enviadas

Ninguém precisa apagar avaliações para publicar uma revisão. Cada mudança tem um efeito:

| Mudança | Efeito nas avaliações já enviadas |
|---|---|
| Textos (enunciado, descrição, ajuda, imagens, texto de uma opção), cabeçalho e tema | Nenhum: a nota não muda |
| Embaralhar, paginação e regras de validação | Nenhum: valem só para os próximos envios |
| Pesos, pontos máximos, pontuação das opções e lógica condicional | A nota é **recalculada** com as respostas já dadas, sem o avaliador refazer nada |
| Adicionar perguntas ou seções | Você escolhe ao publicar: deixá-las **fora da nota** de quem já enviou (padrão) ou **reabrir** essas avaliações para que respondam as novas (as respostas atuais ficam) |
| Remover pergunta que já tem respostas | Pede confirmação: as respostas ficam guardadas, saem da nota e a nota é recalculada |

Depois da publicação, nota do projeto e ranking são recalculados. Avaliações descartadas não são reabertas.

### O que impede a publicação

Algumas mudanças mudariam o sentido de respostas já dadas. Elas só valem para perguntas **que já têm respostas**: pergunta ainda sem resposta pode ser mudada à vontade. Ao publicar, cada bloqueio aparece com o nome da pergunta e um atalho **Ir para a pergunta**, que fecha o painel e leva você direto a ela no rascunho.

| Bloqueio | O que fazer |
|---|---|
| Trocar o tipo da pergunta | Volte ao tipo original, ou crie uma pergunta nova e remova a antiga |
| Remover uma opção já marcada | Edite o texto da opção em vez de removê-la |
| Desativar a opção "Outro" já usada | Mantenha a opção ativada |
| Remover ou reordenar linhas/colunas de uma grade | Só renomeie ou acrescente linhas/colunas no fim |
| Mudar o mínimo/máximo de uma escala | Volte aos valores originais, ou crie uma pergunta nova |
| Mudar pontos/rubrica de pergunta de pontuação manual, ou passar a pontuar manualmente | Crie uma pergunta nova com a pontuação desejada |
| Mudar o modo da nota final (calculada, manual ou sem nota) | Não muda com o evento em andamento: volte ao modo publicado |

Se outra pessoa fechar a revisão enquanto você publica, ou se a nota de alguma avaliação não puder ser recalculada, nada é aplicado e a versão publicada continua valendo.

Vínculos (formulários de um projeto e peso relativo) continuam travados com o projeto publicado. Todo formulário vinculado precisa estar publicado para o evento ser publicado. Veja [Publicação do formulário](/documentacao/form-builder/publicacao).
