# Importar Projetos e Disciplinas via CSV

Em vez de cadastrar um por um, você pode importar vários projetos ou disciplinas de uma vez a partir de uma planilha salva em **CSV**. Funciona em eventos e em apresentações.

## Onde fica

- **Evento**: em **Recursos → Projetos** ou **Recursos → Disciplinas**, botão **Importar CSV**. Exige a permissão **Gerenciar recursos**.
- **Apresentação**: na aba **Recursos**, nas seções de projetos e de disciplinas. Projetos só podem ser importados enquanto a apresentação está em rascunho; disciplinas, até ela ser encerrada.

Projetos e disciplinas são importados separadamente, cada um com seu próprio arquivo.

## Passo a passo

1. Abra **Importar CSV** e clique em **Baixar modelo**.
2. Preencha o modelo no Excel, Google Planilhas ou LibreOffice, mantendo a primeira linha (cabeçalho).
3. Salve como **CSV** (no Excel: *Arquivo → Salvar como → CSV*). O arquivo pode ter até 1 MB.
4. Envie o arquivo. Nada é criado ainda: o app mostra uma **revisão** com o que está pronto, as linhas com erro e os avisos.
5. Clique em **Importar**. Só as linhas válidas entram; as com erro ficam de fora.
6. Use **Baixar linhas com erro** para receber um CSV só com essas linhas e uma coluna `erro` explicando cada uma. Corrija e importe esse arquivo de novo.

## Arquivo de disciplinas

Uma disciplina por linha.

| Coluna | Obrigatória | O que vai nela |
|---|---|---|
| `nome` | Sim | Nome da disciplina (até 100 caracteres) |
| `descricao` | Não | Até 500 caracteres |
| `responsaveis` | Não | Professores responsáveis, separados por `\|` (até 30) |

Exemplo:

| nome | descricao | responsaveis |
|---|---|---|
| Física | Mecânica, eletricidade e ondas. | Prof. Marcos Lima \| Profa. Júlia Reis |
| Programação | | Prof. Renato Alves |

## Arquivo de projetos

**Uma linha por membro**: repita o nome do projeto em cada integrante da equipe. As linhas com o mesmo nome viram um único projeto.

| Coluna | Obrigatória | O que vai nela |
|---|---|---|
| `projeto` | Sim | Nome do projeto |
| `descricao` | Não | Até 1000 caracteres. Basta na primeira linha do projeto |
| `disciplinas` | Não | Nomes separados por `\|`. Basta na primeira linha do projeto |
| `membro` | No evento, sim | Nome do integrante |
| `email` | Não | E-mail do integrante |
| `ra` | Não | RA ou matrícula |
| `lider` | Não | `sim` ou `x` marca o líder (um por projeto) |

Exemplo:

| projeto | descricao | disciplinas | membro | email | ra | lider |
|---|---|---|---|---|---|---|
| Robô seguidor de linha | Robô autônomo que segue uma faixa preta. | Física \| Programação | Ana Souza | ana@escola.edu.br | 2024001 | sim |
| Robô seguidor de linha | | | Bruno Lima | bruno@escola.edu.br | 2024002 | |
| Horta inteligente | Irrigação automática. | Biologia | Carla Dias | | 2024003 | sim |

- **Evento**: o nome do projeto vai até 150 caracteres e todo projeto precisa de ao menos um membro.
- **Apresentação**: o nome tem de 2 a 120 caracteres e a equipe é opcional.
- **Disciplinas citadas que ainda não existem são criadas** na importação. A revisão mostra quais serão criadas antes de você confirmar.
- No evento, projetos importados nascem como **rascunho**, como no cadastro manual. A importação respeita o prazo de edição de projetos definido nas [configurações do evento](/documentacao/eventos/configuracoes).

## Como o app lê o arquivo

- O cabeçalho aceita variações: maiúsculas, acentos e nomes alternativos como `Aluno` ou `Integrante` (para `membro`), `Matrícula` (para `ra`) e `E-mail`. Colunas desconhecidas são ignoradas, com aviso.
- O separador pode ser `;` ou `,`; o app detecta sozinho. Acentos funcionam tanto em arquivos UTF-8 quanto no CSV padrão do Excel.
- Linhas totalmente vazias são ignoradas. O número de linha mostrado nos erros é o mesmo da planilha.

## Erros e avisos

**Erros** tiram a linha da importação. No arquivo de projetos, um erro em qualquer linha tira **o projeto inteiro**, e todas as linhas dele vão para o arquivo de linhas com erro, para você corrigir e reimportar a equipe completa.

- Nome obrigatório vazio ou longo demais.
- E-mail inválido.
- E-mail, RA ou líder preenchidos sem o nome do membro.
- Projeto de evento sem nenhum membro.

**Avisos** não impedem a importação:

- **Nome já existente**: projetos e disciplinas com o mesmo nome de um que já existe são ignorados, nunca sobrescritos. A comparação ignora maiúsculas, acentos e espaços extras (*Robô* e *robo* são o mesmo nome).
- **Nome repetido no arquivo** (disciplinas): vale a primeira linha.
- **Descrição ou disciplinas diferentes** entre linhas do mesmo projeto: vale a primeira linha que as preencheu.
- **Membro repetido** no mesmo projeto: entra uma vez só.
- **Mais de um líder**: o primeiro fica como líder; os demais entram sem liderança.

## Limites

- Até 500 projetos ou 200 disciplinas por importação.
- Até 100 membros e 30 disciplinas por projeto.
- Imagens não são importadas: adicione depois, editando o projeto ou a disciplina.

Veja também [Disciplinas e Projetos do Evento](/documentacao/eventos/criacao/disciplinas-projetos) e [Apresentações](/documentacao/apresentacoes/introducao).
