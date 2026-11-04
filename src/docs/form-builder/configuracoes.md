# Configurações do Formulário

As configurações definem quem vê o formulário, como ele é apresentado ao avaliador e como a nota é produzida.

## Visibilidade

| Opção | Quem acessa |
|---|---|
| **Privado** | Só o dono |
| **Não listado** | Qualquer pessoa com o link, em modo visualização |
| **Público** | Qualquer pessoa, em modo visualização, e aparece listado em "Todos" |

Em todos os casos, editar continua restrito ao dono.

## Experiência do avaliador

- Numeração automática das perguntas
- Uma pergunta por página (modo quiz)
- Progresso por seção
- Rascunho automático: as respostas são guardadas enquanto o avaliador preenche
- Confirmação antes de enviar
- **Embaralhar a ordem das perguntas**: sorteia a ordem para cada avaliador, dentro de cada seção; perguntas com [lógica condicional](/documentacao/form-builder/logica-condicional) ficam fixas

## Avaliação e pontuação

- **Modo de pontuação**: sem pontuação ou ativado (cálculo automático)
- **Exigir nota final do avaliador**: só com "sem pontuação"; o avaliador informa uma nota ao finalizar
- **Nota máxima**: escala da nota (ex.: 10, 100)
- **Mostrar pesos ao avaliador**

Detalhes em [Pontuação e Pesos](/documentacao/form-builder/pontuacao). Fora do rascunho (publicado, arquivado ou encerrado), essas opções ficam travadas, porque mudam o cálculo das notas. As demais continuam editáveis.

## Comentário geral

- **Permitir comentário geral** (ligado por padrão): ao concluir a avaliação, o avaliador vê um campo opcional, de até 2.000 caracteres, para comentar o projeto. Nunca é obrigatório e não entra na nota. Desligado, o campo não aparece e qualquer texto já guardado é descartado no envio.
- Se o formulário exige justificativa para nota abaixo da média, o comentário escrito nesse campo já a cumpre.

## Preferências globais

Três preferências pessoais afetam o formulário aberto: **versionamento automático**, **perguntas obrigatórias por padrão** e **confirmar antes de excluir pergunta**. Valem para todos os formulários que você edita e são gerenciadas em [Configurações da conta](/documentacao/conta/configuracoes). Quando o evento define uma delas, ela aparece como **Definido pelo evento** e não pode ser alterada.
