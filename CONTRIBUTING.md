# Contribuindo com o Santa Avalia

O Santa Avalia é mantido por uma equipe fechada e **não aceita contribuições externas** (issues ou pull requests de fora da equipe) no momento. Este guia descreve o fluxo interno e vale para os três repositórios: [app principal](https://github.com/NickMarques005/santa-avalia), [API](https://github.com/NickMarques005/santa-avalia-api) e [auth](https://github.com/NickMarques005/santa-avalia-auth).

## Sumário

- [Branches e deploy](#branches-e-deploy)
- [Commits](#commits)
- [Antes de enviar](#antes-de-enviar)
- [Padrões de código](#padrões-de-código)
- [Segredos e arquivos grandes](#segredos-e-arquivos-grandes)

## Branches e deploy

| Repositório | Branch de produção | Deploy |
| --- | --- | --- |
| santa-avalia | `main` | Railway, a cada push |
| santa-avalia-api | `main` | Railway (Dockerfile), a cada push |
| santa-avalia-auth | `main` | Railway, a cada push |

Como um push no branch de produção **publica direto**, o trabalho do dia a dia acontece no `new-develop` (no auth, num branch próprio). Depois de validado, o `new-develop` entra no `main` por fast-forward: `git checkout main && git merge --ff-only new-develop && git push`.

Quando uma mudança atravessa repositórios (por exemplo, uma rota nova na API usada pelo app), suba **primeiro a API** e depois o front, para o app nunca chamar uma rota que ainda não existe.

## Commits

Use [Conventional Commits](https://www.conventionalcommits.org/pt-br/), com a descrição em português e no imperativo ou no presente:

```text
feat(awards): painel de detalhes da premiação
fix(admin): data de divulgação lida do ciclo de vida do evento
refactor(events): separa o pós-evento em subfeature
```

Tipos mais usados: `feat`, `fix`, `refactor`, `perf`, `docs`, `chore` e `test`. O escopo é a feature ou o domínio afetado.

## Antes de enviar

Rode as checagens do repositório que você alterou e só envie com tudo passando:

| Repositório | Comandos |
| --- | --- |
| santa-avalia / santa-avalia-auth | `npm run lint` e `npm run build` |
| santa-avalia-api | `npm run lint`, `npm run build` e `npm test` |

Teste também no navegador o fluxo que você mudou, com o [ambiente local completo](docs/instalacao.md) no ar.

## Padrões de código

- **TypeScript estrito:** sem `any` novo; tipos do front espelham os DTOs da API.
- **Organização por feature:** código de um domínio fica em `src/features/<feature>` (front) ou `src/domains/<domínio>` (API). Componentes e hooks usados só por uma página ficam dentro da pasta da página. O que é reutilizado sem regra de negócio vai para `shared/`.
- **Código mínimo:** resolva o problema pedido, sem abstrações para casos hipotéticos.
- **Comentários explicam o porquê**, não repetem o que o código já diz.
- **Estilos:** SCSS Modules por componente.
- **Textos da interface** em português, claros e sem jargão técnico.

## Segredos e arquivos grandes

- Nunca versione `.env`, `.env.development`, `.env.production`, credenciais do Firebase ou certificados. Variáveis novas entram no `.env.example` com um comentário explicando o uso.
- Imagens e vídeos grandes vão para o armazenamento de mídia (ImageKit/R2), não para o git.
