# Importar do Google Forms

Traga formulários do Google Forms para o Santa Avalia e continue editando por aqui. Há três caminhos:

- **Como rascunhos**: cada formulário escolhido vira um rascunho novo na sua biblioteca, com o mesmo título e descrição. Cada importação aceita até **10 formulários**
- **Um formulário inteiro no formulário aberto**: na aba **Templates** do editor, use **Buscar Formulários do Google**, escolha um formulário e decida se ele é adicionado ao final ou substitui o conteúdo atual (com a opção de trazer também o título e a descrição)
- **Perguntas para um formulário aberto**: escolha só as perguntas que quiser de um formulário do Google dentro de um que você já está editando (em Importar Questões)

Em todos é preciso conectar a conta Google e escolher os formulários pelo seletor do Google (como rascunhos e em Importar Questões também dá para colar o link ou ID). Se algum formulário falhar, o motivo é mostrado e os demais são importados normalmente. Importando um único formulário sem ajustes pendentes, o rascunho abre direto no editor; nos outros casos aparece uma lista com os avisos de cada um.

## O que é importado

| Google Forms | Santa Avalia |
|---|---|
| Resposta curta / Parágrafo | Texto Curto / Texto Longo |
| Múltipla escolha, Caixas de seleção, Lista suspensa | Tipos equivalentes |
| Escala linear | Escala Linear |
| Classificação (estrelas) | Avaliação por Estrelas |
| Grade de múltipla escolha / caixas | Grade correspondente |
| Data / Hora | Data / Hora |
| Upload de arquivo | Upload de Arquivo (valem os [tipos e limites do app](/documentacao/form-builder/anexos)) |
| Opção "Outro" | Opção **Outro** da pergunta |
| Título e descrição | Título e Descrição |

Quebras de página viram **seções**.

## O que muda ao importar

- **Imagens** não são transferidas: ao importar como rascunho viram um texto no lugar
- **Pontuação** de quizzes é importada como pontos manuais; revise os pesos
- **Lógica condicional** do Google (ir para a seção, mostrar por resposta) não é importada; refaça com a [Lógica Condicional](/documentacao/form-builder/logica-condicional) do Santa Avalia
- **Vídeos** não são transferidos

Revise e use o [Preview](/documentacao/form-builder/preview) antes de publicar. O caminho inverso está em [Exportar para o Google Forms](/documentacao/form-builder/google-forms/exportacao).
