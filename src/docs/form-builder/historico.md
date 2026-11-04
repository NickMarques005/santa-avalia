# Histórico de Versões

O Form Builder guarda versões do formulário para você poder voltar a um estado anterior. Cada versão guarda título, seções, tema, configurações e pontuação.

## Quando uma versão é criada

| Origem | Quando |
|---|---|
| **Publicação** | Ao publicar o formulário |
| **Automático** | Durante a edição, no máximo a cada 2 horas |
| **Ao sair** | Ao sair do editor, se ao menos 3 seções ou perguntas foram alteradas desde a última versão |
| **Manual** | Quando você salva a versão atual |

As duas origens automáticas podem ser desligadas na preferência **Versionamento automático**, em [Configurações da conta](/documentacao/conta/configuracoes). O histórico guarda até **50 versões**; as mais antigas saem para abrir espaço.

## Ações sobre uma versão

- **Restaurar**: substitui o conteúdo atual pelo da versão; as demais versões continuam no histórico
- **Criar novo**: cria um formulário separado com o conteúdo da versão, sem alterar o atual
- **Excluir versão** e **Limpar histórico**: remoção permanente

> Restaurar altera a estrutura, então só é possível com o formulário em **rascunho**: publicado, arquivado ou encerrado ficam travados (veja [Publicação e Ciclo de Vida](/documentacao/form-builder/publicacao)). Criar novo funciona em qualquer estado.
