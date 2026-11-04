# Política de Cookies

Cookies são pequenos arquivos que o navegador guarda no seu dispositivo. Tecnologias parecidas, como o armazenamento local (*localStorage*), cumprem funções semelhantes. Esta página lista tudo o que o Santa Avalia guarda no seu navegador.

## 1. Resumo

- Usamos **somente itens estritamente necessários** ao funcionamento (login, segurança e preferências da interface).
- **Não usamos** cookies de publicidade, de rastreamento entre sites ou de análise de audiência.
- Como são necessários, eles não dependem de consentimento — mas você tem o direito de saber o que são e para que servem.

## 2. O que guardamos

| Nome | Tipo | Para que serve | Duração |
| --- | --- | --- | --- |
| `__session` | cookie (HttpOnly) | mantém você autenticado | 3 horas ou 5 dias, conforme "manter conectado" |
| `__sessionId` | cookie (HttpOnly) | identifica o dispositivo na lista de sessões e permite encerrá-las | igual ao `__session` |
| `firebase:authUser:*` e bancos `firebase*` | armazenamento local / IndexedDB | estado de autenticação do Firebase (login, renovação do acesso, retorno do login com Google/Microsoft) | até você sair da conta |
| `userRole` | armazenamento local | lembra a função escolhida na tela de entrada | até você limpar o navegador |
| `my-evaluations:*`, `evaluations-overview:*` | armazenamento local | lembra filtros e ordenação das suas listas | até você limpar o navegador |
| `form-print-options`, `form-builder-store` | armazenamento local | lembra opções de impressão e do editor de formulários | até você limpar o navegador |
| `sa-cookie-consent` | armazenamento local | lembra que você já viu o aviso de cookies | até a próxima versão desta política |

## 3. Cookies de terceiros

Durante o login com **Google** ou **Microsoft**, esses provedores podem definir cookies próprios nos domínios deles, regidos pelas políticas de cada um. O Santa Avalia não coloca nenhum cookie de terceiros com finalidade de publicidade ou análise.

## 4. Como controlar

Você pode apagar ou bloquear cookies nas configurações do navegador. Atenção: bloquear os itens da tabela acima impede o login e o uso normal da plataforma.

## 5. Mudanças

Se um dia passarmos a usar cookies opcionais (por exemplo, de análise de uso), atualizaremos esta página e pediremos seu consentimento antes de ativá-los.

## 6. Contato

Dúvidas: **{{contactEmail}}**.
