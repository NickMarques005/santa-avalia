# Lógica Condicional

A lógica condicional faz o formulário se adaptar às respostas: mostra uma pergunta só quando faz sentido e leva o avaliador a outra seção, ou direto ao envio, conforme o que ele respondeu.

## Mostrar uma pergunta condicionalmente

A pergunta aparece quando as condições definidas forem verdadeiras: **todas** (E) ou **qualquer uma** (OU). Cada condição compara uma **pergunta anterior** (na mesma seção ou em seções anteriores) com um valor. Perguntas de escolha comparam pela **opção**, não pelo texto, então renomear a opção não quebra a regra.

| Tipo da pergunta de origem | Operadores |
|---|---|
| Escolha (única) | é, não é |
| Caixas de Seleção | é só, não é só, inclui, não inclui |
| Número, Escala Linear, Estrelas | igual, diferente, maior, maior ou igual, menor, menor ou igual |
| Texto Curto, Texto Longo, E-mail | é igual a, é diferente de, contém, não contém |
| Demais tipos | apenas "foi respondida" / "não foi respondida" |

Todos os tipos aceitam também **foi respondida** e **não foi respondida**.

## Fluxo entre seções

Ao terminar uma seção, o padrão é seguir para a próxima. Também é possível:

- **Ir para a seção Y** — apenas seções **posteriores**
- **Enviar o formulário**, encerrando o preenchimento ali
- Criar regras "Se … então …" por resposta, avaliadas em ordem: vale a primeira que bater, senão vale a ação padrão. Cada seção aceita **até 20 regras**, baseadas em perguntas da própria seção ou de anteriores

## Efeito na nota

Pergunta oculta ou seção não percorrida **não prejudica a nota**. O peso das ocultas é redistribuído proporcionalmente entre as visíveis da mesma seção; uma seção inteira não percorrida sai do cálculo e o restante é renormalizado. Quem acerta tudo o que viu tem nota máxima.

Respostas a perguntas que ficaram ocultas são **descartadas no envio**, e o servidor só exige as obrigatórias que estão ativas. Nos resultados, a pergunta aparece como "Não exibida", sem nota.

## Regras e limites

- A lógica é conferida no editor e **bloqueia a publicação** se for incoerente: pergunta de origem removida ou posterior, operador incompatível com o tipo, opção que não existe mais, "ir para a seção" que volta
- Perguntas com lógica (e as usadas por ela) **não são embaralhadas** quando "Embaralhar perguntas" está ativo
- A lógica não é importada nem exportada pelo [Google Forms](/documentacao/form-builder/google-forms)
