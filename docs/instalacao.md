# Ambiente local completo

Este guia sobe os três repositórios do Santa Avalia na sua máquina: API, app de autenticação e app principal. Siga os passos na ordem.

## Sumário

1. [Pré-requisitos](#1-pré-requisitos)
2. [Estrutura de pastas](#2-estrutura-de-pastas)
3. [Domínios locais (hosts)](#3-domínios-locais-hosts)
4. [Certificados HTTPS](#4-certificados-https)
5. [API](#5-api)
6. [App de autenticação](#6-app-de-autenticação)
7. [App principal](#7-app-principal)
8. [Problemas comuns](#8-problemas-comuns)

## 1. Pré-requisitos

| Ferramenta | Versão | Para quê |
| --- | --- | --- |
| [Node.js](https://nodejs.org/) | 22 ou superior | Os três repositórios |
| [Docker](https://www.docker.com/) + Docker Compose | recente | MongoDB e Redis locais |
| [mkcert](https://github.com/FiloSottile/mkcert) | recente | Certificados HTTPS confiáveis no navegador |
| Git | recente | Clonar os repositórios |

Você também precisa de acesso aos serviços externos do projeto. Peça as credenciais à equipe:

- **Firebase** (Authentication e Cloud Messaging)
- **Cloudflare R2**, com um bucket **de desenvolvimento** cujo nome termina em `-dev`
- **ImageKit** (URL pública das imagens)
- **Brevo** (envio de e-mails; opcional no desenvolvimento)

## 2. Estrutura de pastas

A API e o app principal procuram os certificados numa pasta `certs/` **dois níveis acima** de cada repositório. Clone os repositórios nesta estrutura:

```text
santa-avalia-workspace/
├── certs/                     # certificados do passo 4
├── backend/
│   └── santa-avalia-api/
└── front/
    ├── santa-avalia/
    └── santa-avalia-auth/
```

```bash
mkdir -p santa-avalia-workspace/backend santa-avalia-workspace/front santa-avalia-workspace/certs
cd santa-avalia-workspace
git clone https://github.com/NickMarques005/santa-avalia-api.git backend/santa-avalia-api
git clone https://github.com/NickMarques005/santa-avalia.git front/santa-avalia
git clone https://github.com/NickMarques005/santa-avalia-auth.git front/santa-avalia-auth
```

## 3. Domínios locais (hosts)

Cada app roda num domínio próprio, para que os cookies de sessão funcionem como em produção. Adicione ao arquivo de hosts:

- **Windows:** `C:\Windows\System32\drivers\etc\hosts` (abra o editor como administrador)
- **macOS/Linux:** `/etc/hosts` (com `sudo`)

```text
127.0.0.1 app.santa-avalia-test.com
127.0.0.1 auth.santa-avalia-test.com
127.0.0.1 api.santa-avalia.test
```

## 4. Certificados HTTPS

Instale a autoridade local do mkcert uma vez e gere os certificados dentro de `certs/`, com estes nomes exatos:

```bash
mkcert -install
cd certs

mkcert -key-file app.santa-avalia-test.com-key.pem  -cert-file app.santa-avalia-test.com-cert.pem  app.santa-avalia-test.com
mkcert -key-file auth.santa-avalia-test.com-key.pem -cert-file auth.santa-avalia-test.com-cert.pem auth.santa-avalia-test.com
mkcert -key-file api.santa-avalia.test-key.pem      -cert-file api.santa-avalia.test-cert.pem      api.santa-avalia.test
```

Sem os certificados, a API sobe em HTTP em `localhost`, e os fronts sobem sem HTTPS. Nesse modo o login entre domínios não funciona.

## 5. API

```bash
cd backend/santa-avalia-api
npm install
cp .env.example .env
```

Preencha o `.env` (o [`.env.example`](https://github.com/NickMarques005/santa-avalia-api/blob/main/.env.example) explica cada variável). Depois crie o `.env.development`, que **sobrescreve** o `.env` fora de produção:

```dotenv
MONGO_URI=mongodb://localhost:27017/santa_avalia_dev?directConnection=true
REDIS_URL=redis://localhost:6379
REDIS_MAX_MEMORY_MB=0
R2_BUCKET_NAME=<seu-bucket>-dev
R2_ACCESS_KEY_ID=<chave do bucket de dev>
R2_SECRET_ACCESS_KEY=<segredo do bucket de dev>
MAIL_DEV_ALLOWLIST=seu-email@exemplo.com
```

> **Trava de segurança:** fora de produção, a API se recusa a subir se o MongoDB ou o Redis não forem locais, ou se o bucket não terminar em `-dev`. As rotinas de limpeza que apagam contas no Firebase rodam sempre em modo de simulação (dry-run), e e-mails só são enviados para os endereços do `MAIL_DEV_ALLOWLIST`.

Suba os bancos e a API:

```bash
docker compose up -d mongo redis
npm run dev
```

A API fica em `https://api.santa-avalia.test:5000/api`.

## 6. App de autenticação

```bash
cd front/santa-avalia-auth
npm install
cp .env.example .env
```

Preencha o `.env` com o Firebase e o tenant do provedor SSO. No `.env.development`, aponte para a API e para o app principal:

```dotenv
VITE_SERVER_URL=https://api.santa-avalia.test:5000
VITE_SANTA_AVALIA_MAIN_APP_URL=https://app.santa-avalia-test.com
```

```bash
npm run dev
```

O auth fica em `https://auth.santa-avalia-test.com:8443`.

## 7. App principal

```bash
cd front/santa-avalia
npm install
cp .env.example .env
```

Preencha o `.env` com o Firebase (incluindo a `VITE_FIREBASE_VAPID_KEY` das notificações push). No `.env.development`:

```dotenv
VITE_SERVER_URL=https://api.santa-avalia.test:5000
VITE_SANTA_AVALIA_AUTH_APP_URL=https://auth.santa-avalia-test.com:8443
```

```bash
npm run dev
```

Abra **https://app.santa-avalia-test.com** e entre com uma conta. O app redireciona para o auth e volta logado.

## 8. Problemas comuns

| Sintoma | Causa provável |
| --- | --- |
| API encerra com "O dev tocaria recursos de produção" | `.env.development` ausente, ou com Mongo/Redis remotos, ou bucket sem `-dev` |
| API encerra com "MONGO_URI não está definida" (ou outra variável) | Variável obrigatória faltando no `.env` |
| API não conecta ao MongoDB | O container ainda está iniciando o replica set: espere o `docker compose ps` mostrar `healthy` |
| Navegador acusa certificado inválido | `mkcert -install` não foi rodado, ou o nome do arquivo em `certs/` está diferente |
| `npm run dev` do app principal falha ao abrir a porta 443 | No macOS/Linux, portas abaixo de 1024 exigem permissão de administrador |
| Login volta para a tela de entrada em loop | Domínios do hosts ou URLs do `.env.development` não batem com as da tabela acima |
| E-mail de verificação não chega | Seu endereço não está no `MAIL_DEV_ALLOWLIST`: procure o aviso no log da API |
