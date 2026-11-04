# Personalização de Relatórios

Ao gerar, você escolhe o que entra no relatório e como ele aparece.

## Peças de conteúdo

Cada tipo tem um **resumo** (sempre presente) e peças opcionais, exibidas sempre na mesma ordem. Sem nenhuma peça marcada, sai apenas o resumo (e, no Comparativo, o ranking). Em **CSV**, as peças de gráfico ficam de fora.

Isso permite versões diferentes do mesmo relatório. Para entregar a um grupo de alunos, por exemplo, gere o Relatório de Projeto sem notas por avaliador, desvio padrão, outliers e sinalização de atenção: sobram a nota final, os critérios e os comentários.

## Agrupar e filtrar por disciplina

- **Agrupar:** nos relatórios do Evento e Comparativo, o ranking pode sair em uma tabela por disciplina, com a posição calculada dentro dela. Um projeto de mais de uma disciplina aparece em todas; quem não tem disciplina vai para "Sem disciplina".
- **Filtrar:** no Comparativo, escolher uma disciplina restringe o relatório a ela, e o resumo e as posições passam a valer só para ela.

Não há filtro por **período**: o relatório usa sempre o resultado consolidado do evento inteiro, para os números baterem com a tela de resultados.

## Aparência

- **Cor principal:** usada em títulos e tabelas (PDF, Word e Excel).
- **Logo** (só PDF e Word): *herdar* usa a logo do evento ou, se não houver, a da Santa Avalia; *própria* aceita PNG ou JPG de até **2 MB**; *sem logo* tira a logo do cabeçalho. Se a imagem não puder ser embutida, o arquivo sai com a logo padrão: a geração nunca falha por causa dela.
- **Tema da tabela** (só Excel): o mesmo catálogo de temas da exportação de listas. Sem tema, usa a cor principal.

O padrão de cor e logo vem das configurações do evento. O que você escolhe ao gerar vale só para aquele relatório, campo a campo: mudar só a cor mantém a logo do evento.

## O que o relatório nunca mostra

- O **motivo** com que um organizador descartou uma avaliação, que é nota interna. A avaliação descartada aparece como "Descartada", fora de médias, desvio e ranking, e seu comentário não entra.
- O nome de quem avaliou, em eventos com avaliação anônima.
