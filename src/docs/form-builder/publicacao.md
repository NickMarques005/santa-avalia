# Publicação e Ciclo de Vida

Todo formulário passa por estados que controlam o que pode ser editado e quem pode responder.

| Estado | Significado |
|---|---|
| **Rascunho** | Em construção. Tudo é editável e ninguém responde |
| **Publicado** | Pronto para uso. A estrutura fica travada |
| **Arquivado** | Fora das listagens ativas, com as respostas preservadas |
| **Encerrado** | Estado final de um formulário de evento que terminou |

## Publicar

Para publicar, o formulário precisa de título, ao menos uma seção e uma pergunta, perguntas configuradas de forma coerente ([validação](/documentacao/form-builder/validacao)), [lógica condicional](/documentacao/form-builder/logica-condicional) válida e [pontuação](/documentacao/form-builder/pontuacao) consistente, se ativa. O sistema lista o que falta.

Ao publicar, **seções, perguntas e pontuação ficam travadas**, para não invalidar respostas e notas já registradas. Título, tema e cabeçalho continuam editáveis.

- **Formulário de evento**: os avaliadores designados passam a poder responder, e é isso que permite o evento avançar
- **Formulário próprio**: publicar não libera acesso a terceiros e, por enquanto, só trava a estrutura. Para mostrá-lo a outra pessoa, use a [visibilidade](/documentacao/form-builder/configuracoes#visibilidade) ou o [Link de visualização](/documentacao/form-builder/preview#link-de-visualização)

## Despublicar, arquivar e desarquivar

- **Despublicar** volta a rascunho e libera a edição; as respostas já recebidas são mantidas
- **Arquivar** vale para rascunho ou publicado; tira o formulário das listagens ativas, encerra novos preenchimentos e preserva as respostas
- **Desarquivar** leva um arquivado de volta a rascunho (nunca direto a publicado). Para vários de uma vez, use **Desarquivar vários** na lista de formulários

Despublicar e arquivar não são possíveis enquanto o formulário estiver vinculado a um **projeto publicado**. Com o evento **em andamento**, formulário publicado não é despublicado: para corrigi-lo, abra uma revisão (veja [Imprevistos durante o Evento](/documentacao/eventos/imprevistos)). Em formulário de evento, arquivar e mover para a lixeira exigem a permissão **Gerenciar recursos**.

## Encerrado

Quando o evento é encerrado, seus formulários passam a **Encerrado**: nada mais muda (nem edição, nem arquivar, nem excluir) e não há como voltar.

## Lixeira

Mover para a lixeira tira o formulário da lista e desfaz seus vínculos com projetos. Não é possível se o formulário estiver encerrado, vinculado a um projeto publicado ou já tiver avaliações iniciadas.

O formulário fica **30 dias** na lixeira e depois é excluído de vez, com imagens, vídeos e histórico de versões. Há duas lixeiras:

- **Biblioteca**: em **Meus formulários**, botão **Lixeira** — seus formulários próprios
- **Evento**: em **Recursos → Formulários**, botão **Lixeira** — formulários do evento, para quem tem **Gerenciar recursos**

Na lixeira você pode:

- **Restaurar** um, vários ou todos: o formulário volta como **rascunho** e **sem os vínculos** com projetos, que precisam ser refeitos. No evento, só com o evento aberto
- **Excluir definitivamente** um ou vários, ou **esvaziar** a lixeira. Não dá para desfazer, por isso é preciso digitar o título ou a frase de confirmação

## Usando o formulário

- **Vincular a eventos**: usa um formulário próprio em um ou mais eventos — veja [Formulários do evento](/documentacao/eventos/criacao/formularios)
- **Vincular a projetos**: associa o formulário aos projetos avaliados com ele — veja [Vínculos](/documentacao/avaliacoes/vinculos)

## Reaproveitando formulários

- **Fazer uma cópia** do formulário
- **Criar a partir dele** um novo formulário ou um **template**
- Na aba **Templates** do editor, escolha um template (ou um formulário do Google) para **adicionar ao final** ou **substituir todo o conteúdo** do formulário aberto. Você marca o que mais entra: título e descrição, cor do tema e configurações. Dá para desfazer com Ctrl+Z, exceto as configurações
- **Importar Questões** traz seções e perguntas escolhidas uma a uma de outros formulários, de templates ou do Google Forms para o formulário aberto
- **Exportar** — veja [Google Forms](/documentacao/form-builder/google-forms)
