# Pontuação e Pesos

Cada formulário decide como a nota da avaliação é produzida. Há três modos, escolhidos em [Configurações do Formulário](/documentacao/form-builder/configuracoes):

| Modo | Como a nota nasce |
|---|---|
| **Calculada** | Pontuação **ativada**: o sistema calcula a nota a partir dos pesos e das respostas |
| **Manual** | **Sem pontuação** + **Exigir nota final do avaliador**: o avaliador informa uma nota de 0 até a nota máxima ao finalizar |
| **Nenhuma** | **Sem pontuação** (padrão): o formulário só coleta dados e a avaliação fica sem nota |

Calculada e manual nunca convivem no mesmo formulário. A **nota máxima** define a escala (ex.: 10 ou 100).

## Como os pesos funcionam

Na pontuação, **cada seção é um critério da avaliação** (ex.: "Inovação", "Metodologia", "Apresentação"). O peso da seção define quanto aquele critério vale na nota final, e os relatórios mostram a nota por critério a partir das seções. Para descrever o que se espera em cada nível de um critério, use as **rubricas** das perguntas da seção (veja abaixo).

- **Seção (critério)** — percentual do formulário; os pesos das seções devem somar **100%**
- **Pergunta** — percentual dentro da seção
- **Opção** — pontos de cada alternativa em escolha. Em escolha única, o valor da opção é a nota da pergunta; em caixas de seleção, os pontos somam. A opção **Outro** também pode ter peso
- **Grades** — pontos por célula (linha × coluna)

O sistema pode distribuir os pesos automaticamente (igualmente ou normalizando para 100%); pesos fixados manualmente não são alterados pela redistribuição.

| Pontuação | Tipos |
|---|---|
| **Automática** | Múltipla Escolha, Caixas de Seleção, Lista Suspensa, Escala Linear, Estrelas, Grades |
| **Manual, com rubrica** | Texto Curto, Texto Longo, Upload de Arquivo |
| **Não pontua** | Data, Hora, E-mail, Número, Assinatura |

## Rubricas

Perguntas de pontuação manual usam **rubrica**: níveis (ex.: Excelente, Bom, Regular, Insuficiente), cada um com descrição e pontuação fixa. O avaliador escolhe o nível, e é possível exigir justificativa por pergunta. Pergunta manual com peso **sem rubrica** impede a publicação.

## Para publicar

Com pontuação ativa, o formulário precisa ter ao menos uma pergunta com peso, pesos de seção somando 100% e rubricas válidas.

## Perguntas ocultas

Perguntas ocultas por [lógica condicional](/documentacao/form-builder/logica-condicional) não prejudicam a nota: seu peso é redistribuído entre as visíveis da seção.

## Do avaliador ao projeto

A nota do projeto combina as notas dos avaliadores conforme as configurações de avaliação do **evento**, não do formulário:

- **Média simples** ou **Média ponderada** (usa o peso de cada avaliador no vínculo)
- **Limite para avaliação discrepante**: com 3 ou mais avaliações, as que se afastam da nota consolidada por esse número de pontos são **sinalizadas**, mas **não excluídas** do cálculo

Veja [Avaliações do evento](/documentacao/eventos/avaliacoes-evento). Opcionalmente, o formulário pode mostrar ao avaliador o peso de cada pergunta durante o preenchimento.
