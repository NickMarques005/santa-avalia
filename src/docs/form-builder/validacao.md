# Validação de Respostas

A validação define o que é uma resposta aceitável em uma pergunta. Se a resposta não atende à regra, o avaliador vê uma mensagem e não consegue enviar até corrigir. Cada regra pode ter **mensagem personalizada**; sem ela, o sistema usa uma padrão.

## Regras por tipo

| Tipo | Regras disponíveis |
|---|---|
| **Texto Curto** e **Texto Longo** | Texto (contém, não contém, é uma URL); comprimento mínimo ou máximo; expressão regular (contém, não contém, corresponde, não corresponde) |
| **E-mail** | Formato válido, com expressão regular opcional para restringir (ex.: só o domínio da escola) |
| **Número** | Valor mínimo e máximo |
| **Data** e **Hora** | Mínima e máxima |
| **Caixas de Seleção** | Mínimo e máximo de opções marcadas |
| **Grades** | Exigir resposta em todas as linhas; limitar a uma resposta por coluna |

## Onde é aplicada

- Durante o preenchimento, no navegador do avaliador
- **Também no servidor**, ao enviar: a regra vale mesmo que o navegador seja contornado
- Perguntas ocultas por [lógica condicional](/documentacao/form-builder/logica-condicional) não são validadas

## Regras incoerentes

Regra mal configurada (mínimo maior que o máximo, expressão regular inválida) **bloqueia a publicação**. Para não travar quem responde, uma regra quebrada que passe despercebida é ignorada no momento de responder.
