# Santa Avalia

> Plataforma web para organizar, avaliar e divulgar os resultados de eventos acadêmicos: feiras, mostras, hackathons e apresentações de projetos.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-22-5FA04E?logo=nodedotjs&logoColor=white)
![Licença](https://img.shields.io/badge/licen%C3%A7a-propriet%C3%A1ria-lightgrey)

Este repositório é o **app principal** (front-end) do Santa Avalia. Ele trabalha junto com a [API](https://github.com/NickMarques005/santa-avalia-api) e com o [app de autenticação](https://github.com/NickMarques005/santa-avalia-auth).

## Sumário

- [Contexto](#contexto)
- [Funcionalidades](#funcionalidades)
- [Arquitetura](#arquitetura)
- [Tecnologias](#tecnologias)
- [Pré-requisitos](#pré-requisitos)
- [Instalação](#instalação)
- [Uso](#uso)
- [Estrutura de pastas](#estrutura-de-pastas)
- [Documentação](#documentação)
- [Contribuição](#contribuição)
- [Licença](#licença)

## Contexto

Em feiras e mostras acadêmicas, a avaliação costuma ser feita em papel ou em planilhas e formulários soltos. Distribuir os projetos entre os avaliadores, acompanhar quem já avaliou, consolidar as notas e divulgar o resultado vira trabalho manual e sujeito a erro.

O Santa Avalia reúne o ciclo inteiro de um evento num lugar só, da criação à divulgação dos resultados e aos relatórios. Ele foi feito para:

- **Organizadores** (professores e coordenadores), que montam o evento, a equipe e os critérios.
- **Avaliadores**, que avaliam os projetos pelo celular ou pelo computador, inclusive avaliadores externos convidados por link.
- **Participantes e público**, que acompanham os projetos e os premiados na área pública.

A plataforma **não tem ranking**: nenhum projeto aparece em 1º, 2º ou 3º lugar. Para reconhecer os melhores trabalhos, a organização cria **premiações**, por nota mínima ou por seleção manual.

## Funcionalidades

- **Eventos:** criação com disciplinas, projetos, sessões e equipe; papéis e permissões por membro; ciclo de vida completo (rascunho → publicado → em andamento → encerrado).
- **Form Builder:** formulários de avaliação sem código, com edição colaborativa em tempo real, lógica condicional, validação de respostas, pesos e templates.
- **Avaliação:** atribuição de projetos a avaliadores (designada ou aberta), cronômetro, avaliação atrasada, "não compareceu" e acompanhamento ao vivo.
- **Apresentações:** avaliação de apresentações de projetos com escala de nota própria.
- **Pós-evento e premiação:** notas consolidadas, prêmios e divulgação dos resultados na área pública.
- **Relatórios:** relatórios em PDF, XLSX e Word, com templates.
- **Importação:** projetos e disciplinas por CSV e formulários do Google Forms.
- **Área pública:** páginas de eventos, projetos e premiados.
- **Notificações:** in-app e push.
- **Painel administrativo:** usuários, regras de acesso, arquivos, relatórios e saúde do sistema.

Em produção: **[santa-avalia.com.br](https://santa-avalia.com.br)**.

## Arquitetura

O sistema é dividido em três repositórios:

| Repositório | Papel | Endereço local |
| --- | --- | --- |
| **santa-avalia** (este) | App principal (React) | `https://app.santa-avalia-test.com` |
| [santa-avalia-auth](https://github.com/NickMarques005/santa-avalia-auth) | Login, cadastro e SSO (React) | `https://auth.santa-avalia-test.com:8443` |
| [santa-avalia-api](https://github.com/NickMarques005/santa-avalia-api) | API REST + tempo real (Node.js) | `https://api.santa-avalia.test:5000` |

O login acontece no app de autenticação, que devolve o usuário ao app principal com a sessão em cookie. O app principal conversa com a API por HTTP (`/api`) e por WebSocket (Socket.IO para eventos em tempo real e Yjs para a edição colaborativa de formulários).

## Tecnologias

- **React 19** + **TypeScript** + **Vite 6**
- **React Router 7** (rotas com carregamento sob demanda)
- **TanStack Query** (dados do servidor) e **Zustand** (estado local)
- **SCSS Modules** e componentes do **MUI**
- **Socket.IO** e **Yjs** (tempo real e colaboração)
- **Firebase** (autenticação e notificações push)
- **Recharts**, **Framer Motion** e **GSAP** (gráficos e animações)

## Pré-requisitos

- [Node.js](https://nodejs.org/) **22** ou superior e npm
- A [API](https://github.com/NickMarques005/santa-avalia-api) e o [app de autenticação](https://github.com/NickMarques005/santa-avalia-auth) rodando localmente
- [mkcert](https://github.com/FiloSottile/mkcert), para os certificados HTTPS locais
- Um projeto no [Firebase](https://firebase.google.com/) com Authentication ativo

## Instalação

Resumo para quem já tem a API e o auth rodando. O passo a passo completo do ambiente (hosts, certificados, bancos e os três repositórios) está em **[docs/instalacao.md](docs/instalacao.md)**.

```bash
git clone https://github.com/NickMarques005/santa-avalia.git
cd santa-avalia
npm install
```

Crie os arquivos de ambiente a partir do modelo e preencha os valores:

```bash
cp .env.example .env
cp .env.example .env.development
```

| Arquivo | Conteúdo |
| --- | --- |
| `.env` | Configuração comum: Firebase, `VITE_API_ROUTE`, Google Forms |
| `.env.development` | URLs locais (`VITE_SERVER_URL`, `VITE_SANTA_AVALIA_AUTH_APP_URL`) |
| `.env.production` | URLs de produção, usadas no `npm run build` |

Nenhum desses arquivos é versionado.

## Uso

Com a API e o auth no ar:

```bash
npm run dev
```

Abra **https://app.santa-avalia-test.com**. Sem sessão, o app redireciona para o login no app de autenticação.

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento com HMR (HTTPS, porta 443) |
| `npm run build` | Checagem de tipos + build de produção em `dist/` |
| `npm run preview` | Serve o build localmente |
| `npm run lint` | ESLint em todo o projeto |
| `npm run build:analyze` | Build com o mapa de tamanho dos pacotes (`dist/stats.html`) |
| `npm run video:optimize` | Otimiza os vídeos da landing page |

Em produção, o `dist/` é servido pelo Caddy (veja o [`Caddyfile`](Caddyfile)), que devolve o `index.html` nas rotas do SPA.

## Estrutura de pastas

```text
src/
├── app/         # App raiz, roteador, contextos globais e stores
├── features/    # Uma pasta por domínio (events, form-builder, awards, reports...)
│   └── <feature>/
│       ├── components/ hooks/ services/ types/ helpers/
│       └── pages/<Página>/   # componentes e hooks locais da página
├── shared/      # Componentes, hooks, estilos e utilitários sem regra de negócio
├── docs/        # Documentação para o usuário final, exibida em /documentacao
├── legal/       # Termos de uso e políticas de privacidade e cookies
└── resources/   # Assets e recursos estáticos
```

## Documentação

- **[docs/instalacao.md](docs/instalacao.md):** ambiente local completo, com os três repositórios.
- **[src/docs/](src/docs/):** manual do usuário (eventos, Form Builder, avaliações, relatórios...), também disponível no app em `/documentacao`.
- **[CONTRIBUTING.md](CONTRIBUTING.md):** fluxo de branches, commits e checagens.

## Contribuição

O projeto é mantido por uma equipe fechada e **não aceita contribuições externas** no momento. O fluxo interno está em [CONTRIBUTING.md](CONTRIBUTING.md).

## Licença

© 2025–2026 Nicolas Marques. **Todos os direitos reservados.** O código está visível para consulta, mas usar, copiar, modificar ou redistribuir exige autorização por escrito. Veja [LICENSE](LICENSE).
