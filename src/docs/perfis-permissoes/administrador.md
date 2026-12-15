# Administrador

O Administrador cuida da plataforma: usuários, eventos, relatórios, arquivos e saúde do sistema. Tem acesso ao **painel de administração** e a todas as áreas dos outros papéis.

## O que o Administrador gerencia

- **Usuários:** cria, edita (nome, papel e status) e remove usuários, aprova contas pendentes e responde às solicitações. Um usuário removido vai para a lixeira de usuários e pode ser restaurado.
- **Eventos:** arquiva e desarquiva, envia à lixeira, restaura e destaca eventos.
- **Relatórios:** gerencia os relatórios de todos os eventos: reprocessa falhas, revoga links compartilhados e envia à lixeira (restaurável por 30 dias).
- **Arquivos:** acompanha o uso de armazenamento e os arquivos órfãos.
- **Sistema:** acompanha a saúde dos serviços, as filas de tarefas e o uso de recursos.
- **Logs:** erros do servidor, falhas de tarefas em segundo plano e ações administrativas. As escritas feitas por administradores são registradas, e os registros são apagados após o prazo de retenção.

## Contas e solicitações

Contas com e-mail externo nos papéis que exigem aprovação ficam **Pendentes** até ela. Chegam ao Administrador pedidos de validação de conta, reativação de conta e troca de papel; aprovar aplica o efeito (ativa a conta ou muda o papel). Solicitações não respondidas a tempo expiram. Veja [Cadastro e Acesso](/documentacao/conta/acesso).

## Regras de acesso

Em **Gerenciar Usuários → ⋮ → Regras de acesso**, o Administrador define quem precisa de e-mail institucional:

- **Domínios institucionais:** `@unisanta.br` sempre vale; outros podem ser adicionados. O domínio precisa ser exato (subdomínios como `aluno.unisanta.br` não contam).
- **Por papel**, para e-mails externos: exigir e-mail institucional para **criar conta**, para **entrar** (exigir para entrar também exige para criar conta) e exigir **aprovação** da conta nova. A aprovação do papel Administrador é sempre obrigatória.

Por padrão tudo fica liberado. Liberar a aprovação de um papel pede confirmação. As mudanças valem no próximo login: sessões abertas continuam. Ao editar o papel de um usuário, o Administrador pode escolher um papel que a regra bloquearia; o painel avisa que o usuário não conseguirá entrar.

## Dentro de um evento

O papel de Administrador não dá acesso automático a todos os eventos: para atuar em um evento, é preciso ser membro. Como membro, ele tem todas as permissões do evento e pode usar a intervenção de emergência para despublicá-lo. Arquivar, desarquivar e enviar eventos à lixeira ele faz sem ser membro.

## Boas práticas

- Mantenha poucas contas com papel Administrador.
- Use o papel Gerente para a operação diária dos eventos.
