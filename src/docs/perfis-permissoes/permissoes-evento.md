# Permissões do Evento

Cada evento tem sua própria matriz de permissões por papel. Ela vale só para aquele evento e se soma ao papel global descrito em [Tipos de Usuário](/documentacao/perfis-permissoes/introducao). Para alterá-la é preciso a permissão **Gerenciar configurações**.

## As 12 permissões

| Permissão | O que libera |
|---|---|
| **Editar informações do evento** | Editar dados do evento, arquivar, desarquivar e duplicar |
| **Gerenciar membros** | Convidar, adicionar diretamente (se o evento permitir) e remover membros |
| **Publicar** | Publicar e despublicar, iniciar, encerrar, estender prazo, cancelar e publicar resultados |
| **Gerenciar configurações** | Alterar as configurações do evento |
| **Avaliar projetos** | Preencher e enviar avaliações |
| **Gerenciar recursos** | Criar, editar e remover projetos, disciplinas, formulários e vínculos |
| **Adicionar membros** | Enviar convites a novas pessoas |
| **Ver atividades do evento** | Ver o histórico de atividades |
| **Exportar dados** | Exportar dados do evento |
| **Gerenciar sessões** | Editar sessões e designar vínculos a elas |
| **Gerenciar avaliações** | Bloquear e desbloquear, marcar não compareceu, abrir nova rodada, descartar avaliações de terceiros e ver o resultado consolidado |
| **Gerar relatórios** | Gerar, agendar e compartilhar relatórios do evento |

O **Organizador** e o **Administrador** como membro têm todas as permissões. Excluir o evento e gerenciar Organizadores são ações só do Organizador.

## Presets

- **Padrão:** configuração recomendada para a maioria dos eventos.
- **Aberto:** mais flexibilidade para todos os participantes.
- **Restrito:** controle centralizado nos organizadores.
- **Personalizado:** você define cada permissão na matriz.

Enquanto um preset (Padrão, Aberto ou Restrito) está ativo, a matriz fica travada; para ajustar permissão por permissão, escolha Personalizado. No papel Avaliador, nunca estão disponíveis as permissões de editar o evento, gerenciar membros, publicar e gerenciar configurações. **Gerenciar avaliações** vem dos presets e não é editável no Personalizado.

## Matriz por preset

Marcado com **X** quando o papel tem a permissão. G = Gerente, A = Avaliador.

| Permissão | Padrão G | Padrão A | Aberto G | Aberto A | Restrito G | Restrito A |
|---|---|---|---|---|---|---|
| Editar informações | X | | X | | | |
| Gerenciar membros | X | | X | | X | |
| Publicar | | | X | | | |
| Gerenciar configurações | | | | | | |
| Avaliar projetos | | X | X | X | | X |
| Gerenciar recursos | X | | X | X | X | |
| Adicionar membros | | | X | X | | |
| Ver atividades | X | X | X | X | X | |
| Exportar dados | X | | X | | | |
| Gerenciar sessões | X | | X | X | X | |
| Gerenciar avaliações | X | | X | | X | |
| Gerar relatórios | X | | X | | X | |

Em todos os presets, **Gerenciar configurações** fica só com o Organizador e o Administrador.

## Organizador

**Organizador** é uma marca dada a um membro, além do papel. Só Gerentes e Administradores podem ser Organizadores. Quem cria o evento é Organizador; só um Organizador promove ou remove outro, e o último Organizador não pode ser removido.

## Como alguém entra na equipe

- **Convite:** enviado por quem tem permissão; vale por 7 dias e a pessoa precisa aceitar.
- **Pedido de entrada:** a pessoa pede para entrar em eventos com inscrições abertas; os organizadores são avisados e, se o evento exigir aprovação, respondem ao pedido.
- **Adição direta:** quando o evento permite, quem gerencia membros adiciona a pessoa sem convite.

Veja também [Colaboradores](/documentacao/eventos/introducao/colaboradores) e [Configurações do Evento](/documentacao/eventos/configuracoes).
