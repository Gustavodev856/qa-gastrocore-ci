
# QA E2E - GastroCore

[![QA E2E](https://github.com/Gustavodev856/qa-gastrocore-ci/actions/workflows/qa-e2e.yml/badge.svg?branch=main)](https://github.com/Gustavodev856/qa-gastrocore-ci/actions)

Automação de testes End-to-End (E2E) utilizando Playwright e GitHub Actions para validar funcionalidades do GastroCore ERP.

## Tecnologias

- Node.js
- TypeScript
- Playwright
- GitHub Actions

## Cenários automatizados

1. Validação dos campos de login.
2. Autenticação e acesso ao painel executivo.
3. Carregamento da página inicial.
4. Acesso ao módulo Cozinhas & Filiais.

## Executar localmente

Instalar dependências:

```bash
npm install
npx playwright install chromium
```

Executar os testes:

```bash
npm test -- --project=chromium
```

## Pipeline CI

A pipeline é executada automaticamente em:

- Push na branch main.
- Pull Requests direcionados à main.
- Execução manual pelo GitHub Actions.

A execução utiliza Playwright e disponibiliza o relatório HTML como artifact por 7 dias.

## Configuração de credenciais

Cadastrar as seguintes GitHub Actions Secrets:

- E2E_USER
- E2E_PASSWORD

Nunca compartilhar credenciais no repositório.

## Navegadores

- Chromium
- Firefox
- WebKit
