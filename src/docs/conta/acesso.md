# Cadastro e Acesso

Como criar a conta, entrar no Santa Avalia e o que acontece quando a conta precisa de aprovação.

## Cadastro

Você informa nome, nome de usuário, e-mail e senha e **escolhe o papel** (Avaliador, Gerente ou Administrador; veja [Tipos de Usuário](/documentacao/perfis-permissoes/introducao)). Por padrão qualquer e-mail é aceito; o Administrador pode exigir **e-mail institucional** (sempre `@unisanta.br`, mais os domínios que ele adicionar) para criar conta e/ou para entrar em cada papel, nas **Regras de acesso**. Quando exigido, a tela de cadastro e login avisa. Também é possível se cadastrar e entrar com **Google** ou **Microsoft**, com as mesmas regras.

Você recebe um e-mail para **verificar a conta** e pode pedir um novo se ele não chegar.

## Aprovação da conta

- **E-mail institucional:** a conta fica ativa depois da verificação.
- **E-mail externo:** fica ativa direto, exceto nos papéis em que o Administrador exige aprovação (o papel Administrador sempre exige). Nesses, depois da verificação a conta fica **aguardando aprovação** e o sistema abre uma solicitação de validação para o Administrador. Enquanto isso, você pode enviar uma mensagem opcional a ele. Aprovada a solicitação, a conta passa a **Ativo**.

## Entrar

- Com **e-mail ou nome de usuário** e senha, ou por **Google/Microsoft**.
- A sessão dura **3 horas**, ou **5 dias** se você optar por manter-se conectado. O login por Google ou Microsoft sempre dura 5 dias.
- Quem esqueceu a senha a redefine por um link enviado ao e-mail. Contas que só entram por Google ou Microsoft não têm senha para redefinir (veja [Configurações da Conta](/documentacao/conta/configuracoes)).

## Reativar uma conta inativa

Uma conta desativada por um administrador não entra no sistema. Você pede a reativação informando seu e-mail ou nome de usuário, recebe um link por e-mail e descreve o motivo. O Administrador analisa e a resposta chega por e-mail.

## Solicitações

| Tipo | Quando existe |
|---|---|
| **Validação de conta** | E-mail externo no cadastro, em papel que exige aprovação |
| **Reativação de conta** | Pedido de conta inativa |
| **Troca de papel** | Pedida nas configurações da conta |

O administrador as vê como não respondidas, respondidas ou expiradas; a solicitação expira se ninguém responder a tempo.

## Sessões e dispositivos

Cada login em um navegador ou dispositivo cria uma **sessão**. Encerrar uma sessão derruba o dispositivo de verdade: na próxima ação ele é desconectado. Ao trocar a senha, todos os dispositivos são desconectados.

## Sessão expirada

Quando a sessão acaba ou é encerrada em outro lugar, o app avisa e oferece entrar novamente ou ficar na página; o aviso volta na próxima falha de autenticação. Depois de 10 minutos sem atividade, o app passa a conferir a sessão a cada minuto.
